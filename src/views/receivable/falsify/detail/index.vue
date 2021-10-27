<template>
  <div>
    <search-form :dialogBatchShow="dialogBatchShow" />
    <div class="table-content">
      <page-operation @action="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
    <dialog-batch v-if="dialogBatchShow" v-model="dialogBatchShow"></dialog-batch>
  </div>
</template>

<script>
  // import { mapActions } from 'vuex';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogBatch from './component/DialogBatch.vue';

  export default {
    components: {
      pageTable,
      SearchForm,
      DialogForm,
      DialogBatch,
      pageOperation,
    },
    data() {
      return {
        dialogShow: false,
        dialogBatchShow: false,
        uData: null,
      };
    },
    methods: {
      /**
       * @batch-reduction 批量减免
       * @reduction 减免
       */
      handleTable(action, row) {
        console.log(action, row);
        switch (action) {
          case 'reduction':
            this.uData = row;
            this.dialogShow = true;
            break;
          case 'batch-reduction':
            // this.uData = { ...row, isEdit: true };
            this.dialogBatchShow = true;
            break;
          default:
            break;
        }
      },
    },
  };
</script>
