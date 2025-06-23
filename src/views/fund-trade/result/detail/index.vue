<template>
  <div>
    <search-form ref="searchRef" />
    <div class="table-content">
      <page-operation @action="handleTable" />
      <page-table @action="handleTable" />
    </div>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';

  export default {
    components: {
      pageTable,
      SearchForm,
      pageOperation,
    },
    data() {
      return {};
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      /**
       * @preview 查看
       * @detail 明细
       */
      // eslint-disable-next-line no-unused-vars
      async handleTable(action, row) {
        switch (action) {
          default:
            break;
        }
      },
    },
  };
</script>
<style lang="scss">
  .compact-box {
    line-height: 18px;
  }
</style>
