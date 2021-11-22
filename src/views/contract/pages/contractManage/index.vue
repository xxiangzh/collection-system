<template>
  <div :key="$route.meta.typeName">
    <search-form />
    <div class="table-content">
      <page-operation />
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
  };
</script>
