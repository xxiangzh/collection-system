<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleEvent" />
      <page-table @action="handleEvent" />
    </div>
    <dialog-log @action="handleEvent" :dialogData="dialogLogData" />
    <dialog-form @action="handleEvent" :dialogData="dialogFormData" />
    <dialog-detail v-if="detailVisible" v-model="detailVisible"></dialog-detail>
  </div>
</template>

<script>
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import DialogLog from './component/DialogLog.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogDetail from './component/DialogDetail.vue';

  export default {
    components: {
      SearchForm,
      pageOperation,
      pageTable,
      DialogLog,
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
        detailVisible: false,
      };
    },
    methods: {
      /**
       * @batchExamine 批量审核
       * @logs 日志
       */
      async handleEvent(type, value) {
        switch (type) {
          case 'logs':
            this.dialogLogData.data = value;
            this.dialogLogData.show = true;
            break;
          case 'examine':
            this.dialogFormData = {
              ...this.dialogFormData,
              show: true,
              title: '审核',
              data: {},
            };
            break;
          case 'batchExamine':
            this.dialogFormData = {
              show: true,
              title: '批量审核',
              data: {},
            };
            break;
          case 'detail':
            this.detailVisible = true;
            break;
          default:
            break;
        }
      },
    },
  };
</script>
