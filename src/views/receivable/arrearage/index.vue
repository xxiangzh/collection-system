<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @behavior="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
    <dialog-detail v-if="dialogDetailShow" v-model="dialogDetailShow" :update-row="uData"></dialog-detail>
    <dialog-print v-if="dialogPrintShow" v-model="dialogPrintShow" :update-row="uData"></dialog-print>
  </div>
</template>

<script>
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogDetail from './component/DialogDetail.vue';
  import DialogPrint from './component/DialogPrint.vue';

  export default {
    components: {
      pageTable,
      SearchForm,
      DialogForm,
      DialogDetail,
      DialogPrint,
      pageOperation,
    },
    data() {
      return {
        dialogShow: false,
        dialogDetailShow: false,
        dialogPrintShow: false,
        uData: null,
      };
    },
    methods: {
      /**
       * @create 新增
       * @edit 修改
       * @delete 删除
       */
      handleTable(action, row) {
        console.log(action, row);
        switch (action) {
          case 'detail':
            this.uData = { ...row };
            this.dialogDetailShow = true;
            break;
          case 'SMSPush':
          case 'WXPush':
          case 'SMSPushBatch':
          case 'WXPushBatch':
            this.uData = { ...row, pushType: action };
            this.dialogShow = true;
            break;
          case 'print':
          case 'printBatch':
            this.dialogPrintShow = true;
            this.uData = { ...row, printType: action };
            console.log('批量打印');
            break;
          default:
            break;
        }
      },
    },
  };
</script>
