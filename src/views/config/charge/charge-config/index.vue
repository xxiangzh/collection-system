<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @behavior="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
    <dialog-log v-if="dialogLogShow" v-model="dialogLogShow" :update-row="uData"></dialog-log>
  </div>
</template>

<script>
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogLog from './component/DialogLog.vue';

  export default {
    components: {
      pageTable,
      SearchForm,
      DialogForm,
      DialogLog,
      pageOperation,
    },
    data() {
      return {
        dialogShow: false,
        dialogLogShow: false,
        uData: null,
      };
    },
    created() {
      console.log(222);
    },
    methods: {
      /**
       * @create 新增
       * @edit 修改
       * @delete 删除
       */
      handleTable(action, row) {
        console.log(action, row);
        switch (action) {
          case 'create':
            this.uData = null;
            this.dialogShow = true;
            break;
          case 'edit':
            this.uData = { ...row, isEdit: true };
            this.dialogShow = true;
            break;
          case 'cancellation':
            break;
          case 'log':
            this.dialogLogShow = true;
            break;
          default:
            break;
        }
      },
    },
  };
</script>
