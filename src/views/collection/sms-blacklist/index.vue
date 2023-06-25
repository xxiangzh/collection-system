<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleTable" />
      <page-table @action="handleTable" @selection-change="rows = $event" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import SearchForm from './component/SearchForm.vue';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import DialogForm from './component/DialogForm.vue';

  export default {
    components: {
      pageOperation,
      pageTable,
      SearchForm,
      DialogForm,
    },
    data() {
      return {
        dialogShow: false,
        dialogTableShow: false,
        uData: null,
        rows: [],
      };
    },
    methods: {
      ...mapActions('deletes', ['deleteData']),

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
          case 'delete':
            this.deleteData({ data: [{ id: row.id }], text: '是否确定删除该条记录?' });
            break;
          case 'batchDelete':
            if (!this.rows.length) return this.$message.warning('请选择记录');
            this.deleteData({ data: this.rows.map((r) => ({ id: r.id })), text: '是否确定删除选中记录?' });
            break;
          default:
            break;
        }
      },
    },
  };
</script>
