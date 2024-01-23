<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation />
      <page-table />
    </div>
  </div>
</template>

<script>
  import pageTable from './component/Table.vue';
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';

  export default {
    components: {
      pageTable,
      pageOperation,
      SearchForm,
    },
  };
</script>
