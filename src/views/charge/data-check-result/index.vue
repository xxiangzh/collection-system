<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleEvent" />
      <page-table @action="handleEvent" />
    </div>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';

  export default {
    name: 'dataCheckResult',
    components: {
      SearchForm,
      pageOperation,
      pageTable,
    },
    data() {
      return {};
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      /**
       * @red 红冲
       * @log 日志
       */
      async handleEvent(type, value) {
        console.log(value);
        switch (type) {
          default:
            break;
        }
      },
    },
  };
</script>
