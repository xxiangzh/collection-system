<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-table @action="handleEvent" />
    </div>
  </div>
</template>

<script>
  import SearchForm from './component/SearchForm.vue';
  import pageTable from './component/Table.vue';

  export default {
    components: {
      SearchForm,
      pageTable,
    },
    data() {
      return {};
    },
    methods: {
      /**
       * @print 打印
       *
       */
      async handleEvent(type) {
        switch (type) {
          case 'serialNo':
            console.log('serialNo');
            break;
          case 'print':
            break;
          default:
            break;
        }
      },
    },
  };
</script>
