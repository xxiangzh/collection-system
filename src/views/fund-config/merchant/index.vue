<template>
  <div>
    <search-form ref="searchForm" />
    <div class="table-content">
      <page-operation @action="handleAction" />
      <page-table @action="handleAction" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
    <dialog-log v-if="dialogLogShow" v-model="dialogLogShow" :update-row="uData" />
  </div>
</template>

<script>
  import SearchForm from './component/SearchForm.vue';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogLog from './component/DialogLog.vue';

  export default {
    components: {
      SearchForm,
      pageTable,
      pageOperation,
      DialogForm,
      DialogLog,
    },
    data() {
      return {
        dialogShow: false,
        dialogLogShow: false,
        uData: null,
      };
    },
    methods: {
      handleAction(action, row) {
        switch (action) {
          case 'create':
            this.uData = null;
            this.dialogShow = true;
            break;
          case 'edit':
            this.uData = { ...row, isEdit: true };
            this.dialogShow = true;
            break;
          case 'detail':
            this.uData = { ...row, isDetail: true };
            this.dialogShow = true;
            break;
          case 'logs':
            this.uData = { ...row };
            this.dialogLogShow = true;
            break;
          default:
            break;
        }
      },
    },
  };
</script>
