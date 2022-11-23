<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @behavior="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogForm from './component/DialogForm.vue';

  export default {
    components: {
      pageTable,
      SearchForm,
      DialogForm,
      pageOperation,
    },
    data() {
      return {
        dialogShow: false,
        uData: null,
      };
    },
    methods: {
      ...mapActions('isEnable', ['enableData']),
      /**
       * @create 新增
       * @edit 修改
       * @delete 删除
       */
      handleTable(action, row) {
        console.log(action, row);
        switch (action) {
          case 'batch':
            this.$router.push({
              path: '/config/category/basic-link/batch',
            });
            break;
          case 'batch-cancel':
            this.$router.push({
              path: '/config/category/basic-link/cancel',
            });
            break;
          case 'edit':
            this.uData = { ...row, isEdit: true, action };
            this.dialogShow = true;
            break;
          case 'delete':
            this.enableData({
              params: { id: row.id },
            });
            break;
          case 'detail':
            this.uData = { ...row, action };
            this.dialogShow = true;
            break;
          case 'editStartTime':
            this.uData = { ...row, action };
            this.dialogShow = true;
            break;
          default:
            break;
        }
      },
    },
  };
</script>
