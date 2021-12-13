<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-table @action="handleEvent" />
    </div>
    <dialog-form @action="handleEvent" :dialogData="dialogFormData" />
  </div>
</template>

<script>
  import SearchForm from './component/SearchForm.vue';
  import pageTable from './component/Table.vue';
  import DialogForm from './component/DialogForm.vue';
  // import Api from './service/api'

  export default {
    components: {
      SearchForm,
      pageTable,
      DialogForm,
    },
    data() {
      return {
        dialogFormData: {
          show: false,
          title: '',
          type: '',
          data: {},
        },
      };
    },
    methods: {
      /**
       *
       */
      async handleEvent(type, value) {
        switch (type) {
          default:
            console.log(value);
            break;
        }
      },
    },
  };
</script>
