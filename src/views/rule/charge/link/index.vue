<template>
  <div>
    <search-form />
    <div class="table-content">
      <ladder />
      <!-- <page-operation @action="handleTableClick('create')" />
      <page-table /> -->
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
      ...mapActions('deletes', ['deleteData']),
      /**
       * @create 新增
       * @edit 修改
       * @delete 删除
       */
      handleTableClick(action, row) {
        switch (action) {
          case 'create':
            this.uData = null;
            this.dialogShow = true;
            break;
          case 'edit':
            this.uData = { ...row, isEdit: true };
            this.dialogShow = true;
            break;
          case 'delete':
            this.deleteData({ id: row.id });
            break;
          default:
            break;
        }
      },
    },
  };
</script>
