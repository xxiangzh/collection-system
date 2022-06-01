<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-table @action="handleEvent" />
    </div>
    <dialog-preview v-if="previewData.show" v-model="previewData.show" :dialogData="previewData"></dialog-preview>
    <!-- <dialog-product @action="handleEvent" :dialogData="dialogProductData" /> -->
  </div>
</template>

<script>
  import SearchForm from './component/SearchForm.vue';
  import pageTable from './component/Table.vue';
  import DialogPreview from './component/DialogPreview.vue';
  // import DialogProduct from './component/DialogProduct.vue';

  export default {
    components: {
      SearchForm,
      pageTable,
      DialogPreview,
      // DialogProduct,
    },
    data() {
      return {
        // dialogProductData: {
        //   show: false,
        //   data: {},
        // },
        previewData: {
          show: false,
        },
      };
    },
    methods: {
      /**
       * @productNamesDetail 收费项明细
       * @print 打印
       *
       */
      async handleEvent(type, value) {
        switch (type) {
          // case 'productNamesDetail':
          //   this.dialogProductData.data = value;
          //   this.dialogProductData.show = true;
          //   break;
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
