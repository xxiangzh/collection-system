<template>
  <div>
    <search-form-prefix labelWidth="90px" />

    <div class="table-content">
      <page-operation @behavior="handleAction" />
      <page-table @action="handleAction" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
    <dialog-code-download v-if="dialogCodeShow" v-model="dialogCodeShow" :update-row="uData"></dialog-code-download>
  </div>
</template>

<script>
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogCodeDownload from './component/DialogCodeDownload.vue';

  export default {
    components: {
      pageTable,
      DialogForm,
      pageOperation,
      DialogCodeDownload,
    },
    data() {
      return {
        dialogShow: false,
        dialogCodeShow: false,
        uData: null,
      };
    },
    methods: {
      /**
       * @create 新增
       * @edit 修改
       */
      handleAction(action, row) {
        switch (action) {
          case 'edit':
            this.uData = { ...row, isEdit: true };
            this.dialogShow = true;
            break;
          case 'create':
            console.log('create');
            this.uData = null;
            this.dialogShow = true;
            break;
          case 'code':
            console.log('create');
            this.handleRow(row);
            this.uData = { ...row };
            this.dialogCodeShow = true;
            break;
          default:
            break;
        }
      },
      // 确定弹窗标题及弹窗二维码
      handleRow(row) {
        switch (row.flag) {
          case 'general':
            row.dialogTitle = '通用收款码';
            row.code_url = row.generalQRSourceUrl;
            break;
          case 'billCode':
            row.dialogTitle = '账单码';
            row.code_url = row.billCodeUrl;
            break;
          case 'parkMonthCardCode':
            row.dialogTitle = '月卡码';
            row.code_url = row.parkMonthCardCodeUrl;
            break;
          case 'parkTempCode':
            row.dialogTitle = '临停码';
            row.code_url = row.parkTempCodeUrl;
            break;
          case 'exclusiveLotCode':
            row.dialogTitle = '产权车位码';
            row.code_url = row.exclusiveLotCodeUrl;
            break;
          case 'meterReadingCode':
            row.dialogTitle = '业主抄表码';
            row.code_url = row.meterReadingCodeUrl;
            break;

          default:
            break;
        }
      },
    },
  };
</script>
