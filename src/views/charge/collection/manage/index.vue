<template>
  <div>
    <search-form ref="search" />
    <div class="table-content">
      <page-operation @behavior="handleTable" />
      <page-table @action="handleTable" />
    </div>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import pageTable from './component/Table.vue';
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';

  export default {
    components: {
      pageTable,
      SearchForm,
      pageOperation,
    },
    data() {
      return {
        dialogShow: false,
        dialogTipShow: false,
        uData: null,
      };
    },
    methods: {
      ...mapActions('upload', ['upload', 'exportFile']),
      /**
       * @create 新增
       * @edit 修改
       * @delete 删除
       */
      async handleTable(action, row) {
        const params = this.$refs.search.getFormData();
        switch (action) {
          case 'offer': // 批量报盘
            this.dialogTipShow = true;
            this.uData = { type: action };
            break;
          case 'counteroffer': // 批量回盘
            this.dialogTipShow = true;
            this.uData = { type: action };
            break;
          case 'export':
            this.exportFile();
            break;
          case 'import':
            await this.upload({
              ...params,
              file: row,
            });
            this.$store.dispatch(`table/getTableData`);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
