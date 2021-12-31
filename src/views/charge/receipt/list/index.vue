<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-table @action="handleEvent" />
    </div>
    <dialog-product @action="handleEvent" :dialogData="dialogProductData" />
  </div>
</template>

<script>
  import SearchForm from './component/SearchForm.vue';
  import pageTable from './component/Table.vue';
  import DialogProduct from './component/DialogProduct.vue';

  export default {
    components: {
      SearchForm,
      pageTable,
      DialogProduct,
    },
    data() {
      return {
        dialogProductData: {
          show: false,
          data: {},
        },
      };
    },
    methods: {
      /**
       * @productNamesDetail 收费项明细
       *
       */
      async handleEvent(type, value) {
        switch (type) {
          case 'productNamesDetail':
            this.dialogProductData.data = value;
            this.dialogProductData.show = true;
            break;
          default:
            console.log(value);
            break;
        }
      },
    },
  };
</script>
