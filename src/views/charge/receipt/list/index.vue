<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleEvent" />
      <page-table @action="handleEvent" />
    </div>
    <dialog-preview
      v-if="previewData.show"
      v-model="previewData.show"
      :dialogData="previewData"
      :showPrint="false"
    ></dialog-preview>
    <dialog-product @action="handleEvent" :dialogData="dialogProductData" />
  </div>
</template>

<script>
  import { mapState, mapActions } from 'vuex';
  import SearchForm from './component/SearchForm.vue';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import DialogPreview from './component/DialogPreview.vue';
  import DialogProduct from './component/DialogProduct.vue';
  import Api from './service/api';

  export default {
    components: {
      SearchForm,
      pageTable,
      DialogPreview,
      DialogProduct,
      pageOperation,
    },
    data() {
      return {
        timer: null,
        dialogProductData: {
          show: false,
          data: {},
        },
        dialogSelectData: {},
        previewData: {
          show: false,
        },
      };
    },
    computed: {
      ...mapState({
        total: (state) => state.table.total,
      }),
    },
    beforeRouteLeave(to, from, next) {
      this.timer && clearInterval(this.timer);
      next();
    },
    methods: {
      ...mapActions('table', ['getTableData']),

      /**
       * @productNamesDetail 收费项明细
       * @print 打印
       *
       */
      async handleEvent(type, value) {
        switch (type) {
          case 'productNamesDetail':
            this.dialogProductData.data = value;
            this.dialogProductData.show = true;
            break;
          case 'print':
            window.localStorage.removeItem('isPrint');
            const url = this.$router.resolve({
              name: 'template',
              query: {
                autoPrint: true,
                no: value.no,
                type: 'RECEIPT',
                title: `电子收据${`+${value?.projectName}` || ''}${`${value?.customerName}` || ''}${`+${value?.no}` || ''}${
                  `+${value?.createTime}` || ''
                }`,
              },
            });
            window.open(url.href, '_blank');
            this.timer = setInterval(async () => {
              if (window.localStorage.getItem('isPrint')) {
                window.localStorage.removeItem('isPrint');
                await this.getTableData();
                clearInterval(this.timer);
              }
            }, 1000);
            break;
          case 'batchPrint':
            if (!this.dialogSelectData?.selectData?.length) {
              this.$message.warning('请勾选需要打印的通知单');
              return;
            }
            const params = {
              type: 'RECEIPT',
              fullPrintFlag: this.dialogSelectData.isAll,
              noList: this.dialogSelectData.isAll
                ? undefined
                : this.dialogSelectData.selectData.map((item) => {
                    return {
                      no: item.no,
                    };
                  }),
              ...this.dialogSelectData.params,
            };
            const urls = this.$router.resolve({
              name: 'template',
              query: {
                params: JSON.stringify(params),
                type: 'RECEIPT',
                title: '电子收据',
                autoPrint: true,
                batchPrint: true,
                api: 'receiptBatchPreview',
              },
            });
            if (this.dialogSelectData.selectData.length > 1) {
              const printNum = this.dialogSelectData.isAll ? this.total : this.dialogSelectData.selectData.length;
              const text = `批量打印${printNum || 'x'}份${printNum >= 100 ? '，可能等待时间较长' : ''}`;
              this.$confirm(text, '确认', {
                customClass: 'danger-msg',
                center: true,
              })
                .then(async () => {
                  window.open(urls.href, '_blank');
                })
                .catch(() => {});
            } else {
              window.open(urls.href, '_blank');
            }
            break;
          case 'checked':
            this.dialogSelectData = value;
            break;
          case 'preview':
            this.previewData = {
              show: true,
              data: {
                no: value?.no,
                type: 'RECEIPT',
              },
            };
            break;
          case 'invalidReceipt':
            await this.$confirm(`请确认是否作废收据？`, '提示', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              customClass: 'danger-msg',
              center: true,
            });
            await Api.baseApi({ no: value.no }, 'invalidReceipt');
            this.$message.success('作废成功');
            this.getTableData();
            break;
          case 'createReceipt':
            await this.$confirm(`请确认是否开立收据？`, '提示', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              customClass: 'danger-msg',
              center: true,
            });
            await Api.baseApi({ no: value.serialNo }, 'createReceipt');
            this.$message.success('开立成功');
            this.getTableData();
            break;
          default:
            console.log(value);
            break;
        }
      },
    },
  };
</script>
