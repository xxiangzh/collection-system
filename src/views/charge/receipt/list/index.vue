<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleEvent" />
      <page-table @action="handleEvent" />
    </div>
    <dialog-preview v-if="previewData.show" v-model="previewData.show" :dialogData="previewData"></dialog-preview>
    <dialog-product @action="handleEvent" :dialogData="dialogProductData" />
  </div>
</template>

<script>
  import { mapState } from 'vuex';
  import SearchForm from './component/SearchForm.vue';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import DialogPreview from './component/DialogPreview.vue';
  import DialogProduct from './component/DialogProduct.vue';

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
    methods: {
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
          default:
            console.log(value);
            break;
        }
      },
    },
  };
</script>
