<template>
  <div>
    <search-form ref="searchForm" />
    <div class="table-content">
      <page-operation @behavior="handleAction" />
      <page-table @action="handleAction" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
    <dialogProject v-if="dialogProjectShow" v-model="dialogProjectShow" :update-row="uData" />
  </div>
</template>

<script>
  import SearchForm from './component/SearchForm.vue';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogProject from './component/DialogProject.vue';

  export default {
    components: {
      SearchForm,
      pageTable,
      DialogForm,
      pageOperation,
      DialogProject,
    },
    data() {
      return {
        dialogShow: false,
        dialogProjectShow: false,
        uData: null,
      };
    },
    methods: {
      /**
       * @create 新增
       * @edit 修改
       */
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
          case 'allocation':
            this.uData = { ...row };
            this.dialogProjectShow = true;
            break;
          default:
            break;
        }
      },
    },
  };
</script>
