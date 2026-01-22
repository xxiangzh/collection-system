<template>
  <div>
    <el-dialog
      :title="dialogTitle"
      @close="handleClick('cancel')"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogShow"
      width="90%"
      v-loading="loading"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <elm-form
        :ref-obj.sync="searchFormData.ref"
        :data="searchFormData.data"
        :rules="searchFormData.rules"
        :field-list="searchFormData.fieldList"
        :btnList="searchFormData.btnList"
        :list-type-info="listTypeInfo"
        @handleEvent="handleEvent"
        @handleClick="handleClick"
        label-width="auto"
        inline
      >
        <template v-slot:form-payTime>
          <el-date-picker
            v-model="searchFormData.data.payTime"
            v-bind="payTimeEl"
            @change="handleEvent('payTime', searchFormData.data.payTime)"
            @blur="payTimeEl.setDisabledDate()"
          />
        </template>
        <template v-slot:form-payAmount>
          <div class="input-range">
            <el-input
              v-model="searchFormData.data.payAmountStart"
              v-inputLimit="{ limit: 2, type: '+', min: 0 }"
              @blur="blur('min')"
            />
            <span>-</span>
            <el-input
              v-model="searchFormData.data.payAmountEnd"
              v-inputLimit="{ limit: 2, type: '+', min: 0 }"
              @blur="blur('max')"
            />
          </div>
        </template>
      </elm-form>

      <elm-vxe-table
        border
        :columns="columns"
        :data="tableData"
        :highlight-current-row="false"
        :showPagination="false"
        :max-height="500"
        show-summary
        :summary-method="getSummaries"
        @selection-change="handleSelectionChange"
        class="mb-15"
      />

      <elm-form
        v-if="isCreate"
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        label-width="auto"
        inline
      />
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleClick('save')" :disabled="loading">保存</el-button>
        <el-button @click="handleClick('cancel')">取消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { formatTime, formatObj } from '@/utils/util.js';
  import { SEARCH_FIELD_LIST_DIALOG, FIELD_LIST_DIALOG, generateTimeEl } from '../constant/fields';
  import { COLUMNS_DIALOG } from '../constant/columns';
  import sApi from '@/api/select';
  import Api from '@/views/fund-serial/fund-serial-list/service/api';
  import api from '../service/api';

  export default {
    name: 'DialogAdd',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    computed: {
      isCreate() {
        return this.updateRow?.isCreate;
      },
      isAdd() {
        return this.updateRow?.isAdd;
      },
      dialogTitle() {
        return this.isCreate ? '新增存现' : this.isAdd ? '添加存现' : '';
      },
    },
    data() {
      return {
        dialogShow: true,
        searchFormData: {
          data: {},
          ref: null,
          rules: {},
          fieldList: SEARCH_FIELD_LIST_DIALOG,
          btnList: [
            { label: '查询', type: 'primary', event: 'search' },
            { label: '重置', type: 'default', event: 'reset' },
          ],
        },
        payTimeEl: generateTimeEl(),
        listTypeInfo: {
          projectList: [],
          accountNoList: [],
        },
        form: {},
        formData: {
          ref: null,
          rules: {},
          fieldList: FIELD_LIST_DIALOG,
        },
        accountNoMap: {},
        columns: [],
        tableData: [],
        selectedRows: [],
        loading: false,
        calcLoading: false,
      };
    },
    async created() {
      this.searchFormData.fieldList[0].show = !!this.isCreate;
      this.columns = [
        {
          type: 'selection',
          width: '40px',
        },
        ...COLUMNS_DIALOG,
      ];
      const { data } = await sApi.projectList({});
      this.listTypeInfo.projectList = formatObj(data, { label: 'name', value: 'id' }, true);
      this.init();
    },
    methods: {
      ...mapActions('saves', { handleSave: 'saveData' }),
      async init() {
        const date = new Date();
        const payTimeEnd = formatTime(date, '{y}-{m}-{d} 23:59:59');
        date.setMonth(date.getMonth() - 1);
        const payTimeStart = formatTime(date, '{y}-{m}-{d} 00:00:00');
        this.searchFormData.data = {
          payTime: [payTimeStart, payTimeEnd],
        };
        this.handleEvent('payTime', this.searchFormData.data.payTime);

        const { projectId } = this.updateRow;
        if (projectId) {
          this.$set(this.searchFormData.data, 'projectId', projectId);
          this.getAccountNoList(projectId);
          this.getTableData();
        }
      },
      async handleEvent(ev, val) {
        switch (ev) {
          case 'projectId':
            this.$set(this.form, 'accountNo', '');
            this.getAccountNoList(val);
            this.getTableData();
            break;
          case 'payTime':
            this.searchFormData.data.payTimeStart = val ? val[0] : '';
            this.searchFormData.data.payTimeEnd = val ? val[1] : '';
            break;
          default:
            break;
        }
      },
      async getAccountNoList(projectId) {
        const { data } = await Api.baseApi(
          {
            projectIds: [projectId, this.listTypeInfo.projectList[projectId].legalOrganizationId],
          },
          'bankInfoList'
        );
        const accountNoList = [];
        data.forEach((i) => {
          this.accountNoMap[i.bankNo] = i;
          accountNoList.push({
            label: `${i.name} ${i.bankNo}`,
            value: i.bankNo,
          });
        });
        this.listTypeInfo.accountNoList = accountNoList;
      },
      blur(type) {
        const { payAmountStart, payAmountEnd } = this.searchFormData.data;
        switch (type) {
          case 'min':
            const max = payAmountEnd != null ? payAmountEnd : 99999999999;
            if (this.Big(payAmountStart || 0).gt(max)) {
              this.searchFormData.data.payAmountStart = max;
            }
            break;
          case 'max':
            const min = payAmountStart != null ? payAmountStart : 0;
            if (this.Big(payAmountEnd || 0).lt(min)) {
              this.searchFormData.data.payAmountEnd = min;
            }
            break;
          default:
            break;
        }
      },
      async getTableData() {
        const { payTimeStart, payTimeEnd, projectId } = this.searchFormData.data;
        if (!projectId) {
          this.$message.warning('物业项目不能为空');
          return;
        }
        if (!payTimeStart || !payTimeEnd) {
          this.$message.warning('收款时间不能为空');
          return;
        }
        const {
          data: { records },
        } = await api.baseApi({ ...this.searchFormData.data, pageNo: 1, pageSize: 1000 }, 'getPaySerialList');
        this.tableData = (records ?? []).map((item) => {
          const { amount, depAmount } = item;
          return {
            ...item,
            depAmount: depAmount ?? amount,
          };
        });
        this.handleSelectionChange([]);
      },
      getSummaries(param) {
        const { columns, data } = param;
        const sums = [];
        columns.forEach((column, index) => {
          if (index === 1) {
            sums[index] = '总计';
            return;
          }
          if (['amount', 'depAmount'].includes(column.property)) {
            const values = data.map((item) => Number(item[column.property]));
            sums[index] = values
              .reduce((prev, curr) => {
                return prev.plus(curr || 0);
              }, this.Big(0))
              .toNumber();
          }
        });

        return sums;
      },
      handleSelectionChange(rows) {
        this.selectedRows = rows;
        if (this.isCreate) {
          this.calcAmount();
        }
      },
      calcAmount() {
        this.calcLoading = true;
        try {
          let amount = this.Big(0);
          this.selectedRows.forEach((i) => {
            amount = amount.plus(i.amount);
          });
          const depAmount = Math.floor(amount.toNumber() * 10) / 10;
          this.form = {
            ...this.form,
            depAmount,
            eraseAmount: Math.round((amount.toNumber() - depAmount) * 100) / 100,
          };
        } catch (error) {
          console.log(error);
        } finally {
          this.calcLoading = false;
        }
      },
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            await this.getTableData();
            break;
          case 'reset':
            this.init();
            break;
          case 'cancel':
            this.$emit('input', false);
            break;
          case 'save':
            if (!this.selectedRows.length) {
              this.$message.warning('请选择数据');
              return;
            }
            if (this.isAdd) {
              this.$emit('add', this.selectedRows);
              this.$emit('input', false);
              return;
            }
            if (this.Big(this.form.depAmount || 0).lte(0)) {
              this.$message.warning('本次存现金额必须大于0');
              return;
            }
            await Promise.all([this.formData.ref.validate()]);

            this.loading = true;
            try {
              if (this.isCreate) {
                const { projectId } = this.searchFormData.data;
                const { accountNo } = this.form;
                const params = {
                  ...this.form,
                  projectId,
                  projectName: this.listTypeInfo.projectList[projectId].label,
                  accountName: this.accountNoMap[accountNo].name,
                  bankName: this.accountNoMap[accountNo].depositBank,
                  detailItems: this.selectedRows,
                };
                await this.handleSave({ params });
              }
              this.$emit('input', false);
            } catch (error) {
              this.loading = false;
            }
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  .input-range {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 240px;
    border-radius: 4px;
    border: 1px solid #ddd;
    &::v-deep {
      .el-input {
        display: flex;
      }
      input {
        border: none;
      }
    }
  }
</style>
