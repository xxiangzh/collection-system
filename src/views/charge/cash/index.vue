<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleEvent" />
      <page-table @action="handleEvent" />
    </div>
    <!-- <dialog-log v-if="logVisible" v-model="logVisible"></dialog-log> -->
    <no-edit-table v-if="dialogLogData.show" v-model="dialogLogData.show" :dialogData="dialogLogData"></no-edit-table>
    <dialog-form @action="handleEvent" :dialogData="dialogFormData" />
    <dialog-detail v-if="detailVisible" v-model="detailVisible"></dialog-detail>
  </div>
</template>

<script>
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  // import DialogLog from './component/DialogLog.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogDetail from './component/DialogDetail.vue';
  import { COLUMNS_DETAIL } from './constant/columns';

  export default {
    components: {
      SearchForm,
      pageOperation,
      pageTable,
      // DialogLog,
      DialogForm,
      DialogDetail,
    },
    data() {
      return {
        dialogFormData: {
          show: false,
          title: '',
          data: {},
        },
        dialogLogData: {
          show: false,
          data: {},
        },
        logVisible: false,
        detailVisible: false,
      };
    },
    methods: {
      /**
       * @batchExamine 批量审核
       * @logs 日志
       * @detail 查看详情
       */
      async handleEvent(type, row) {
        switch (type) {
          case 'log':
            this.dialogLogData = {
              show: true,
              params: {
                id: row.id,
              },
              showPagination: false,
              typeName: 'charge-logs',
            };
            break;
          case 'examine':
            this.dialogFormData = {
              ...this.dialogFormData,
              ...row,
              show: true,
              title: '审核',
              data: {},
            };
            break;
          // case 'batchExamine':
          //   this.dialogFormData = {
          //     show: true,
          //     title: '批量审核',
          //     data: {},
          //   };
          //   break;
          case 'detail':
            console.log(row, 'row');
            this.dialogLogData = {
              show: true,
              title: '收费项明细',
              params: {
                data: row.no,
              },
              columns: COLUMNS_DETAIL,
              showPagination: false,
              typeName: 'charge-detail',
            };
            break;
          default:
            break;
        }
      },
    },
  };
</script>
