<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleEvent" />
      <page-table @action="handleEvent" @select="selectedRows = $event" />
    </div>
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';

  export default {
    name: 'chargeDetail',
    components: {
      SearchForm,
      pageOperation,
      pageTable,
    },
    data() {
      return {
        selectedRows: [],
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      /**
       * @cancel 作废/取消作废
       * @log 作废日志
       * @manualTransfer 手动划拨
       */
      async handleEvent(type) {
        switch (type) {
          default:
            break;
        }
      },
    },
  };
</script>
