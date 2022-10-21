<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-table />
    </div>
  </div>
</template>

<script>
  import pageTable from './component/Table.vue';
  import SearchForm from './component/SearchForm.vue';

  export default {
    components: {
      pageTable,
      SearchForm,
    },
    data() {
      return {
        uData: null,
      };
    },
  };
</script>
