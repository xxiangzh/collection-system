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
            const { projectId, receivableDate } = this.$refs.searchRef.$data.formData.data;
            try {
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
