<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleTable('create')" />
      <page-table @action="handleTable" />
    </div>
  </div>
</template>

<script>
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';

  export default {
    components: {
      pageTable,
      SearchForm,
      pageOperation,
    },
  };
</script>
