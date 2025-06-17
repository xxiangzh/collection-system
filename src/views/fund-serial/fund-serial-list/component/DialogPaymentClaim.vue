<template>
  <div>
    <el-dialog
      title="缴费认领"
      @close="handleClick('cancel')"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogShow"
      width="95%"
      top="40px"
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
        label-width="80px"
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
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        label-width="100px"
        inline
        @handleEvent="handleEvent"
      />
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleClick('save')" :disabled="loading">提交</el-button>
        <el-button @click="handleClick('cancel')">取消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { SEARCH_FIELD_LIST_PAYMENT_CLAIM, generateTimeEl } from '../constant/searchFields';
  import { FIELD_LIST_PAYMENT_CLAIM } from '../constant/fields';
  import { COLUMNS_PAYMENT_CLAIM } from '../constant/columns';
  import api from '../service/api';
  import { formatTime, debounce } from '@/utils/util.js';
  import { payChannelList } from '@/enums/commonEnum';
  import { getProjectAssign } from '../service/interactors';

  export default {
    name: 'DialogPaymentClaim',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        columns: COLUMNS_PAYMENT_CLAIM,
        tableData: [],
        selectedRows: [],
        form: {},
        searchFormData: {
          data: {},
          ref: null,
          rules: {},
          fieldList: SEARCH_FIELD_LIST_PAYMENT_CLAIM,
          btnList: [
            { label: '查询', type: 'primary', event: 'search' },
            { label: '重置', type: 'default', event: 'reset' },
          ],
        },
        formData: {
          ref: null,
          rules: {},
          fieldList: FIELD_LIST_PAYMENT_CLAIM,
        },
        loading: false,
        dialogShow: true,
        listTypeInfo: { payChannelList },
        calcLoading: false,
        payTimeEl: generateTimeEl(),
      };
    },
    created() {
      const { userName } = this.$store.state.user.userData;
      const { id, bankTranNo, smy, oppAccountName, oppAccountNo } = this.updateRow;
      this.form = {
        bankTranNo,
        claimAmount: 0,
        claimBy: userName,
        digest: smy,
        fundId: id,
        handlingFee: 0,
        oppAccountName,
        oppAccountNo,
        reclaimAmount: this.updateRow.tranAmount,
        remark: '',
      };
      this.init();
      this.getSelect();
    },
    computed: {},
    watch: {},
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        const { tranTime } = this.updateRow;
        const projectList = await getProjectAssign(this.updateRow);
        let payTime;
        if (tranTime) {
          let date = new Date(tranTime);
          date = new Date(date.setDate(date.getDate() - 1));
          payTime = [formatTime(date, '{y}-{m}-{d} 00:00:00'), formatTime(date, '{y}-{m}-{d} 23:59:59')];
        }
        this.searchFormData.data = { payTime };
        this.handleEvent('payTime', payTime);
        this.listTypeInfo = {
          ...this.listTypeInfo,
          projectList,
        };
        this.getBuildingsList();
        await this.getTableData();
      },
      async getSelect() {
        const [paywayList] = await Promise.all([
          this.getSelectData({
            apiName: 'paywayList',
            alias: { label: 'name', value: 'code' },
          }),
        ]);
        this.listTypeInfo = {
          ...this.listTypeInfo,
          paywayList,
        };
      },
      async getBuildingsList() {
        const { projectIdList, buildingIdList } = this.searchFormData.data;
        if (buildingIdList?.length) {
          buildingIdList.splice(0, buildingIdList.length);
        }
        const { el } = this.$findItem(this.searchFormData.fieldList, 'buildingIdList');
        if (projectIdList?.length === 1) {
          const [buildingsList] = await Promise.all([
            this.getSelectData({
              apiName: 'buildingsList',
              params: { projectId: projectIdList[0] },
            }),
          ]);
          this.listTypeInfo = {
            ...this.listTypeInfo,
            buildingsList,
          };
          el.disabled = false;
        } else {
          this.listTypeInfo = {
            ...this.listTypeInfo,
            buildingsList: [],
          };
          el.disabled = true;
        }
      },
      async getTableData() {
        const { projectIdList, payTimeStart, payTimeEnd, payWay } = this.searchFormData.data;
        if (!payTimeStart || !payTimeEnd) {
          this.$message.warning('收款时间不能为空');
          return;
        }
        const { data } = await api.baseApi(
          {
            ...this.searchFormData.data,
            projectIdList: projectIdList?.length > 0 ? projectIdList : this.listTypeInfo.projectList?.map((i) => i.value),
            payWay: payWay || undefined,
          },
          'getPaySerialList'
        );
        this.tableData = data ?? [];
        this.selectedRows = [];
        this.calcAmount();
      },
      debounceCalcAmount: debounce(async function () {
        this.calcLoading = true;
        try {
          const { handlingFee } = this.form;
          let feeMap = {};
          if (this.selectedRows.length > 0) {
            const { data } = await api.baseApi(
              {
                totalAmount: handlingFee || 0,
                serviceFeeCalDTOList: this.selectedRows.map((i) => ({
                  amount: i.amount,
                  id: i.id,
                  serialNo: i.serialNo,
                })),
              },
              'getFeeList'
            );
            feeMap = data?.reduce((prev, curr) => {
              prev[curr.id] = curr;
              return prev;
            }, {});
          }
          let claimAmount = this.Big(0);
          this.tableData.forEach((i) => {
            i.fee = 0;
            i.claimFee = null;
          });
          this.selectedRows.forEach((i) => {
            i.fee = feeMap[i.id]?.fee;
            i.claimFee = feeMap[i.id]?.claimFee;
            claimAmount = claimAmount.plus(i.amount);
          });
          claimAmount = claimAmount.minus(handlingFee || 0);
          this.form.claimAmount = claimAmount.toNumber();
        } catch (error) {
          console.log(error);
        } finally {
          this.calcLoading = false;
        }
      }, 1000),
      calcAmount() {
        this.calcLoading = true;
        this.debounceCalcAmount();
      },
      handleSelectionChange(rows) {
        this.selectedRows = rows;
        this.calcAmount();
      },
      getSummaries(param) {
        const { columns, data } = param;
        const sums = [];
        columns.forEach((column, index) => {
          if (index === 1) {
            sums[index] = '总计';
            return;
          }
          if (['amount', 'fee', 'claimFee'].includes(column.property)) {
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
      async handleEvent(evName, val) {
        switch (evName) {
          case 'payTime':
            this.searchFormData.data.payTimeStart = val ? val[0] : '';
            this.searchFormData.data.payTimeEnd = val ? val[1] : '';
            break;
          case 'projectIdList':
            this.getBuildingsList();
            break;
          case 'handlingFee':
            this.calcAmount();
            break;
          default:
            break;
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
            if (this.calcLoading) {
              this.$message.warning('正在计算手续费，请稍后再试');
              return;
            }
            if (!this.selectedRows.length) {
              this.$message.warning('请选择数据');
              return;
            }
            if (this.Big(this.form.claimAmount || 0).lte(0)) {
              this.$message.warning('本次认领金额必须大于0');
              return;
            }
            await Promise.all([this.formData.ref.validate()]);
            this.$confirm('您确定要认领吗', '确认', {
              dangerouslyUseHTMLString: true,
              confirmButtonText: '确定',
              cancelButtonText: '返回',
              customClass: 'danger-msg small-btn',
            })
              .then(async () => {
                this.loading = true;
                try {
                  const params = {
                    ...this.form,
                    handlingFee: this.form.handlingFee || 0,
                    claimDetailDTOList: this.selectedRows.map(({ id, fee, claimFee }) => ({ id, fee, claimFee })),
                  };
                  await api.baseApi(params, 'submit');
                  this.$message.success('操作成功');
                  this.loading = false;
                  this.$emit('input', false);
                  this.$emit('refreshTable');
                } catch (error) {
                  this.loading = false;
                }
              })
              .catch(() => {});
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  .normal-dialog::v-deep {
    .elm-form {
      .wid_100 {
        width: 100%;
      }
      .el-form-item.one-line {
        width: 100%;
        height: 1px;
        margin-bottom: 0px !important;
      }
    }
  }
</style>
