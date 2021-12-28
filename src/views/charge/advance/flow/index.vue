<template>
  <div>
    <search-form />
    <div class="table-content">
      <!-- <page-operation @action="handleEvent" :btnDisabled="btnDisabled" /> -->
      <page-table @action="handleEvent" ref="flowTable" />
    </div>
    <dialog-check @action="handleEvent" :dialogData="dialogCheckData" />
    <dialog-log @action="handleEvent" :dialogData="dialogLogData" />
    <dialog-product @action="handleEvent" :dialogData="dialogProductData" />
  </div>
</template>

<script>
  import SearchForm from './component/SearchForm.vue';
  // import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import DialogCheck from './component/DialogCheck.vue';
  import DialogLog from './component/DialogLog.vue';
  import DialogProduct from './component/DialogProduct.vue';
  import { handleSave } from './service/interactors';

  export default {
    components: {
      SearchForm,
      // pageOperation,
      pageTable,
      DialogCheck,
      DialogLog,
      DialogProduct,
    },
    data() {
      return {
        btnDisabled: true,
        dialogCheckData: {
          show: false,
          title: '',
          type: '',
          data: [],
        },
        dialogLogData: {
          show: false,
          data: {},
        },
        dialogProductData: {
          show: false,
          data: {},
        },
      };
    },
    methods: {
      /**
       * @redHedge 红冲
       * @logs 日志
       * @check 审核
       * @cancelCheck 反审
       * @save 审核保存
       */
      async handleEvent(type, value) {
        switch (type) {
          case 'selectTable':
            this.btnDisabled = value.length === 0;
            this.dialogCheckData.data = value;
            break;
          case 'redHedge':
            this.$confirm('确定将该数据红冲处理？', '红冲确认', {
              customClass: 'danger-msg',
              center: true,
            }).then(async () => {
              await handleSave(value, type);
            });
            break;
          case 'logs':
            this.dialogLogData.data = value;
            this.dialogLogData.show = true;
            break;
          case 'check':
            this.dialogCheckData.type = type;
            this.dialogCheckData.show = true;
            this.dialogCheckData.title = '审核';
            break;
          case 'cancelCheck':
            this.dialogCheckData.type = type;
            this.dialogCheckData.show = true;
            this.dialogCheckData.title = '反审';
            break;
          case 'save':
            await handleSave(
              {
                checkStatus: 'NOAPPROVE', // 目前只有未审核的状态下才可以进行操作
                serialNos: this.dialogCheckData.data.map((item) => item.id),
              },
              this.dialogCheckData.type
            );
            this.$refs.flowTable.$refs.elTable.clearSelection();
            this.dialogCheckData.show = false;
            break;
          case 'product':
            this.dialogProductData.data = value;
            this.dialogProductData.show = true;
            break;
          default:
            break;
        }
      },
    },
  };
</script>
