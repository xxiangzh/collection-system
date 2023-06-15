<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
    <dialog-table v-if="dialogTableShow" v-model="dialogTableShow" :update-row="uData"></dialog-table>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import SearchForm from './component/SearchForm.vue';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogTable from './component/DialogTable.vue';

  export default {
    components: {
      pageOperation,
      pageTable,
      SearchForm,
      DialogForm,
      DialogTable,
    },
    data() {
      return {
        dialogShow: false,
        dialogTableShow: false,
        uData: null,
      };
    },
    methods: {
      ...mapActions('deletes', ['deleteData']),
      ...mapActions('isEnable', ['enableData']),
      ...mapActions('table', ['getTableData']),

      handleTable(action, row) {
        switch (action) {
          case 'create':
            this.uData = null;
            this.dialogShow = true;
            break;
          case 'edit':
            this.uData = { ...row, isEdit: true };
            this.dialogShow = true;
            break;
          case 'updateLogs':
            this.uData = { ...row, source: 'modifyLogs' };
            this.dialogTableShow = true;
            break;
          case 'enable':
            this.enableData({
              params: {
                isEnabled: !row.isEnabled,
                id: row.id,
              },
              message: row.isEnabled ? '禁用成功' : '启用成功',
            });
            break;
          case 'del':
            this.deleteData({ id: row.id });
            break;
          default:
            break;
        }
      },
    },
  };
</script>
