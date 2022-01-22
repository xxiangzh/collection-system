<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation />
      <page-table @action="handleTable" />
    </div>
    <no-edit-table v-if="dialogLogData.show" v-model="dialogLogData.show" :dialogData="dialogLogData"></no-edit-table>
    <dialog-handle v-if="dialogDetailData.show" v-model="dialogDetailData.show" :update-row="dialogDetailData"></dialog-handle>
  </div>
</template>

<script>
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogHandle from './component/DialogHandle.vue';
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
      };
    },
    methods: {
      /**
       * @log 日志
       * @detail 现金详情
       * @reduction 减免
       * @checked 部分勾选
       */
      handleTable(action, row) {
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
          default:
            break;
        }
      },
    },
  };
</script>
