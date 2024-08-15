<template>
  <div>
    <search-form />
    <div class="table-content">
      <!-- <page-operation @action="handleEvent" /> -->
      <page-table @action="handleEvent" />
    </div>
  </div>
</template>

<script>
  import SearchForm from './component/SearchForm.vue';
  // import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';

  export default {
    name: 'chargeDetail',
    components: {
      SearchForm,
      // pageOperation,
      pageTable,
    },
    data() {
      return {};
    },
    methods: {
      async handleEvent(type, row) {
        console.log(type, row);
        switch (type) {
          default:
            break;
        }
      },
    },
  };
</script>
