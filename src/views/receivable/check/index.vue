<template>
  <div>
    <search-form ref="searchRef" />
    <div class="table-content">
      <page-operation @action="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <no-edit-table v-if="dialogLogData.show" v-model="dialogLogData.show" :dialogData="dialogLogData"></no-edit-table>
    <dialog-handle v-if="dialogDetailData.show" v-model="dialogDetailData.show" :update-row="dialogDetailData"></dialog-handle>
    <DialogProgress :show="dialogProgress" :isComplete="isProgressComplete" @after="afterProgressComplete" />
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogHandle from './component/DialogHandle.vue';
  import { fetch } from './service/interactors.js';
  import { formatTime } from '@/utils/util.js';
  import { COLUMNS_LOG } from './constant/columns';

  export default {
    components: {
      pageTable,
      SearchForm,
      pageOperation,
      DialogHandle,
    },
    data() {
      return {
        dialogLogData: {
          show: false,
          data: {},
        },
        dialogDetailData: {
          show: false,
          data: {},
        },
        dialogProgress: false,
        isProgressComplete: false,
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      ...mapActions('upload', ['exportFile']),
      /**
       * @log 日志
       * @detail 现金详情
       * @check 手动生成应收
       */
      async handleTable(action, row) {
        switch (action) {
          case 'log':
            this.dialogLogData = {
              show: true,
              params: {
                logType: 'receivable_check',
                relativeId: row?.errorRecordNo,
                projectId: row?.projectId,
              },
              columns: COLUMNS_LOG,
              showPagination: false,
              width: '600px',
            };
            break;
          case 'detail':
          case 'handle':
            this.dialogDetailData = {
              show: true,
              isEdit: action === 'handle',
              row,
            };
            break;
          case 'check':
            this.dialogProgress = true;
            try {
              const { projectId, receivableDate } = this.$refs.searchRef.$data.formData.data;
              await fetch(
                {
                  projectId,
                  receivableMonth: receivableDate ? `${receivableDate}-01` : formatTime(new Date(), '{y}-{m}-01'),
                },
                'manualCheck',
                {
                  timeout: 180 * 1000,
                  retry: 0,
                }
              );
              this.isProgressComplete = true;
            } catch (error) {
              this.dialogProgress = false;
              this.isProgressComplete = false;
            }
            break;
          case 'handleUnusual':
            if (row.errorReasonCode === 'product_rel_date_is_end') {
              // 客户收费项关联已终止，对应功能为【查看收费项关联】
              this.$router.push({
                name: '/config/category/basic-link',
                params: row,
              });
            } else if (row.errorReasonCode === 'fee_product_is_energy_false') {
              const { id, projectId, chargeObjectType, chargeObjectId, productId } = row;
              const data = await fetch({ projectId, chargeObjectType, chargeObjectId, productId }, 'feeProductDetail');

              // 是否关联仪表为否，对应功能为【修改收费项】
              this.$router.push({
                name: '/config/category/basic',
                params: { ...row, ...data, recErrorId: id, errorProductId: productId },
              });
            } else if (row.errorReasonCode === 'advance_account_no_deduct') {
              const { id, projectId, chargeObjectType, chargeObjectId, productId } = row;
              await fetch({ projectId, chargeObjectType, chargeObjectId, productId, recErrorId: id }, 'checkOne');
              this.$message.success('操作成功');
              this.getTableData();
            }
            break;
          case 'export':
            this.exportFile();
            break;
          default:
            break;
        }
      },
      afterProgressComplete() {
        this.dialogProgress = false;
        this.$message.success('校验成功');
        this.getTableData();
        this.isProgressComplete = false;
      },
    },
  };
</script>
