<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
    <dialog-distribute
      v-if="dialogDistributeShow"
      v-model="dialogDistributeShow"
      :update-row="uData"
      @input="distributeChange"
    ></dialog-distribute>
    <dialog-assign-house v-if="dialogAssignHouseShow" v-model="dialogAssignHouseShow" :update-row="uData"></dialog-assign-house>
    <dialog-table v-if="dialogTableShow" v-model="dialogTableShow" :update-row="uData"></dialog-table>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import SearchForm from './component/SearchForm.vue';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogDistribute from './component/DialogDistribute.vue';
  import DialogAssignHouse from './component/DialogAssignHouse.vue';
  import DialogTable from './component/DialogTable.vue';

  export default {
    components: {
      pageOperation,
      pageTable,
      SearchForm,
      DialogForm,
      DialogDistribute,
      DialogAssignHouse,
      DialogTable,
    },
    data() {
      return {
        dialogShow: false,
        dialogDistributeShow: false,
        dialogAssignHouseShow: false,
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
          case 'distribute':
            this.uData = { id: row.id };
            this.dialogDistributeShow = true;
            break;
          case 'assignHouse':
            this.uData = { ...row };
            this.dialogAssignHouseShow = true;
            break;
          case 'detail':
            this.uData = { ...row, isDetail: true };
            this.dialogShow = true;
            break;
          case 'switchLogs':
            this.uData = { id: row.id, source: 'switchLogs' };
            this.dialogTableShow = true;
            break;
          case 'assignLogs':
            this.uData = { ...row, source: 'assignLogs' };
            this.dialogTableShow = true;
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
      distributeChange({ value, refresh }) {
        this.dialogDistributeShow = value;
        if (refresh) {
          this.getTableData();
        }
      },
    },
  };
</script>
