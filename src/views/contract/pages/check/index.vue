<template>
  <div>
    <search-form :ref.sync="searchRef" />
    <div class="table-content">
      <!-- <page-operation :searchRef="searchRef" /> -->
      <page-table />
    </div>
  </div>
</template>

<script>
  import SearchForm from './component/SearchForm.vue';
  import pageTable from './component/Table.vue';
  // import pageOperation from './component/Operation.vue';

  export default {
    components: {
      SearchForm,
      pageTable,
      // pageOperation,
    },
    data() {
      return {
        searchRef: null,
      };
    },
  };
</script>
