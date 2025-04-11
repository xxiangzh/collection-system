<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
    <dialog-table v-if="dialogTableShow" v-model="dialogTableShow" :update-row="uData"></dialog-table>
    <distribute v-if="distributeShow" v-model="distributeShow" :update-row="uData" @input="distributeChange"></distribute>
    <cancel-distribute
      v-if="cancelDistributeShow"
      v-model="cancelDistributeShow"
      :update-row="uData"
      @input="distributeChange"
    ></cancel-distribute>
    <dialog-record v-if="dialogRecordShow" v-model="dialogRecordShow" :update-row="uData"></dialog-record>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogTable from './component/DialogTable.vue';
  import Distribute from './component/Distribute.vue';
  import DialogRecord from './component/DialogRecord.vue';
  import CancelDistribute from './component/CancelDistribute.vue';

  export default {
    components: {
      pageTable,
      SearchForm,
      pageOperation,
      DialogForm,
      DialogTable,
      Distribute,
      CancelDistribute,
      DialogRecord,
    },
    data() {
      return {
        dialogShow: false,
        dialogTableShow: false,
        distributeShow: false,
        cancelDistributeShow: false,
        dialogRecordShow: false,
        uData: null,
      };
    },
    methods: {
      ...mapActions('deletes', ['deleteData']),
      ...mapActions('isEnable', ['enableData']),
      ...mapActions('table', ['getTableData']),

      async handleTable(action, row) {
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
            this.distributeShow = true;
            break;
          case 'cancelDistribute':
            this.uData = { id: row.id };
            this.cancelDistributeShow = true;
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
          case 'record':
            this.uData = { ...row };
            this.dialogRecordShow = true;
            break;
          default:
            break;
        }
      },
      distributeChange({ value, refresh, dialog }) {
        dialog === 'distribute' ? (this.distributeShow = value) : (this.cancelDistributeShow = value);
        if (refresh) {
          this.getTableData();
        }
      },
    },
  };
</script>
