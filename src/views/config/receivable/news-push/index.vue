<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @behavior="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <dialog-form v-if="dialogData.show" v-model="dialogData.show" :update-row="dialogData"></dialog-form>
  </div>
</template>

<script>
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogForm from './component/DialogForm.vue';

  export default {
    components: {
      pageTable,
      SearchForm,
      pageOperation,
      DialogForm,
    },
    data() {
      return {
        dialogData: {
          show: false,
          data: {},
        },
      };
    },
    methods: {
      /**
       * @create 新建
       * @edit 编辑
       * @enable 启用/禁用
       */
      handleTable(action, row) {
        switch (action) {
          case 'create':
            this.dialogData = {
              show: true,
              isEdit: false,
              row: {},
            };
            break;
          case 'edit':
            this.dialogData = {
              show: true,
              isEdit: true,
              id: row?.id,
            };
            break;
          case 'enable':
            this.dialogData = {
              show: true,
              isEdit: true,
              row,
            };
            break;
          default:
            break;
        }
      },
    },
  };
</script>
