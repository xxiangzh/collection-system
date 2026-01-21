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
    >
      <div v-if="isEdit" style="display: flex; justify-content: space-between">
        <elm-form
          :ref-obj.sync="searchFormData.ref"
          :data="searchFormData.data"
          :rules="searchFormData.rules"
          :field-list="searchFormData.fieldList"
          :btnList="searchFormData.btnList"
          :list-type-info="listTypeInfo"
          @handleEvent="handleEvent"
          label-width="auto"
          inline
        >
        </elm-form>

        <div class="operate-button">
          <elm-buttons
            :groupOptions="{}"
            :buttons="[
              {
                name: '添加',
                type: 'primary',
                click: () => {
                  handleClick('add');
                },
              },
            ]"
          >
          </elm-buttons>
        </div>
      </div>

      <elm-vxe-table
        border
        :columns="columns"
        :data="filterTableData"
        :highlight-current-row="false"
        :showPagination="false"
        :max-height="500"
        show-summary
        :summary-method="getSummaries"
        class="mb-15"
      />

      <elm-form
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        label-width="auto"
        inline
        :disabled="isDetail"
      >
        <template slot="form-fileUrl">
          <el-image
            v-if="form.fileUrl"
            :src="form.fileUrl"
            :preview-src-list="[form.fileUrl]"
            fit="contain"
            style="width: 450px; height: 200px"
          >
          </el-image>
          <span v-else>暂无</span>
        </template>
      </elm-form>
      <span slot="footer" class="dialog-footer" v-if="!isDetail">
        <el-button type="primary" @click="handleClick('save')" :disabled="loading">保存</el-button>
        <el-button @click="handleClick('cancel')">取消</el-button>
      </span>
    </el-dialog>
    <dialog-add v-if="dialogAddShow" v-model="dialogAddShow" :update-row="uData" @add="addTableData"></dialog-add>
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { formatObj } from '@/utils/util.js';
  import { FIELD_LIST_DIALOG } from '../constant/fields';
  import { COLUMNS_DIALOG, MORE_COLUMNS_DIALOG } from '../constant/columns';
  import sApi from '@/api/select';
  import Api from '@/views/fund-serial/fund-serial-list/service/api';
  import api from '../service/api';
  import DialogAdd from './DialogAdd.vue';

  export default {
    name: 'DialogUpdateDetail',
    components: {
      DialogAdd,
    },
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    computed: {
      isEdit() {
        return this.updateRow?.isEdit;
      },
      isDetail() {
        return this.updateRow?.isDetail;
      },
      dialogTitle() {
        return this.isEdit ? '修改' : this.isDetail ? '存现明细' : '';
      },
      filterTableData() {
        return this.searchFormData.data.stateText
          ? this.tableData.filter((row) => row.stateText?.includes(this.searchFormData.data.stateText))
          : this.tableData;
      },
    },
    data() {
      return {
        dialogShow: true,
        searchFormData: {
          data: {},
          ref: null,
          rules: {},
          fieldList: [
            {
              label: '状态',
              value: 'stateText',
              type: 'select',
              list: 'statusList',
              event: 'statusChange',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
          ],
          btnList: [],
        },
        listTypeInfo: {
          statusList: [
            {
              label: '已确认',
              value: '已确认',
            },
            {
              label: '已取消',
              value: '已取消',
            },
          ],
          accountNoList: [],
        },
        form: {},
        formData: {
          ref: null,
          rules: {},
          fieldList: [],
        },
        accountNoMap: {},
        columns: [],
        tableData: [],
        addData: [],
        loading: false,
        dialogAddShow: false,
        uData: null,
      };
    },
    async created() {
      this.getDetails();
      this.columns = [...COLUMNS_DIALOG, ...MORE_COLUMNS_DIALOG];
      this.formData.fieldList = [...FIELD_LIST_DIALOG];
      if (this.isEdit) {
        this.columns.push({
          label: '操作',
          width: 100,
          prop: 'name',
          fixed: 'right',
          render: (h, { row }) => {
            return (
              row.stateText === '已确认' && (
                <div>
                  <el-button type="text" on-click={() => this.handleClick('cancelConfirm', row)}>
                    取消确认
                  </el-button>
                </div>
              )
            );
          },
        });
      }
      if (this.isDetail) {
        this.formData.fieldList.push(
          {
            label: '存现日期',
            value: 'depDate',
            type: 'date',
            el: {
              clearable: true,
              valueFormat: 'yyyy-MM-dd HH:mm:ss',
              'default-time': '00:00:00',
            },
          },
          {
            label: '存现单',
            value: 'fileUrl',
            type: 'slot',
          }
        );
      }
    },
    methods: {
      ...mapActions('updates', { handleUpdate: 'updateData' }),
      async getDetails() {
        const {
          data: { detailItems, fileUrl, ...otherProps },
        } = await api.baseApi({ id: this.updateRow?.id }, 'getDetail');
        this.tableData = detailItems ?? [];
        this.form = { ...otherProps, fileUrl: this.isDetail ? fileUrl : '' };
        this.getAccountNoList(this.form.projectId);
      },
      async getAccountNoList(projectId) {
        const { data: list } = await sApi.projectList({});
        const projectList = formatObj(list, { label: 'name', value: 'id' }, true);
        const { data } = await Api.baseApi(
          {
            projectIds: [projectId, projectList[projectId].legalOrganizationId],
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
      async handleEvent(ev) {
        switch (ev) {
          case 'statusChange':
            this.calcAmount();
            break;
          default:
            break;
        }
      },
      addTableData(rows) {
        this.addData.push(...rows);
        this.tableData.push(...rows);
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
      calcAmount() {
        this.calcLoading = true;
        try {
          let amount = this.Big(0);
          this.filterTableData.forEach((i) => {
            if (i.stateText !== '已取消') {
              amount = amount.plus(i.amount);
            }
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
      async handleClick(evName, row) {
        switch (evName) {
          case 'search':
            await this.getTableData();
            break;
          case 'cancelConfirm':
            this.$confirm('确定要取消确认状态吗', '确认', {
              confirmButtonText: '确定',
              cancelButtonText: '返回',
              customClass: 'danger-msg small-btn',
            })
              .then(async () => {
                const params = {
                  id: this.updateRow?.id,
                  itemId: row?.id,
                };
                await api.baseApi(params, 'cancelConfirm');
                this.$message.success('取消成功');
                this.$set(row, 'stateText', '已取消');
                this.calcAmount();
              })
              .catch(() => {});
            break;
          case 'add':
            this.uData = { projectId: this.form.projectId, isAdd: true };
            this.dialogAddShow = true;
            break;
          case 'cancel':
            this.$emit('input', false);
            break;
          case 'save':
            if (this.Big(this.form.depAmount || 0).lte(0)) {
              this.$message.warning('本次存现金额必须大于0');
              return;
            }
            await Promise.all([this.formData.ref.validate()]);

            this.loading = true;
            try {
              const { accountNo } = this.form;
              const params = {
                ...this.form,
                accountName: this.accountNoMap[accountNo].name,
                bankName: this.accountNoMap[accountNo].depositBank,
                addDetailItems: this.addData,
              };
              await this.handleUpdate({ params });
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
