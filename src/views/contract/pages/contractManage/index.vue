<template>
  <div>
    <search-form :fData="fData" />
    <div class="table-content">
      <page-operation @changeForm="(form) => (fData = form)" />
      <page-table />
    </div>
  </div>
</template>

<script>
  import SearchForm from './component/SearchForm.vue';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';

  export default {
    components: {
      SearchForm,
      pageTable,
      pageOperation,
    },
    data() {
      return {
        fData: {},
        isDeactivated: false,
      };
    },
    deactivated() {
      this.isDeactivated = true;
    },
    activated() {
      if (this.isDeactivated) {
        this.$store.dispatch(`table/getTableData`);
        this.$store.dispatch(`statistics/getStatisticData`);
        this.isDeactivated = false;
      }
    },
  };
</script>
