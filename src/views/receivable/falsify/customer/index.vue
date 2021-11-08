<template>
  <div>
    <search-form @search="handleSearch" ref="searchForm" />
    <div class="table-content">
      <page-table ref="table" />
    </div>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import pageTable from './component/Table.vue';
  import SearchForm from './component/SearchForm.vue';

  export default {
    components: {
      pageTable,
      SearchForm,
    },
    data() {
      return {
        parentDialogShow: false,
        childDialogShow: false,
        linkDialogShow: false,
        parentRow: null,
        childRow: null,
      };
    },
    methods: {
      ...mapActions('deletes', ['deleteData']),
      handleSearch() {
        this.$refs.table.toggleRowExpansion();
      },
    },
  };
</script>

<style>
  .charge-textarea {
    height: 20px;
  }
</style>
