<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
    <dialog-file v-if="dialogUpload" v-model="dialogUpload" :update-row="uData" @input="refreshTable"></dialog-file>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogFile from './component/DialogFile.vue';
  import api from './constant/api';

  export default {
    components: {
      pageTable,
      SearchForm,
      pageOperation,
      DialogForm,
      DialogFile,
    },
    data() {
      return {
        dialogShow: false,
        dialogUpload: false,
        uData: null,
        selectColumns: [], // 选择打印的列表项
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      ...mapActions('isEnable', ['enableData']),

      async handleTable(action, row) {
        switch (action) {
          case 'edit':
            this.uData = { ...row, source: 'edit' };
            this.dialogShow = true;
            break;
          case 'waybillNo':
            this.uData = { ...row, source: 'waybillNo' };
            this.dialogShow = true;
            break;
          case 'upload':
            this.uData = { id: row.id, source: 'upload' };
            this.dialogUpload = true;
            break;
          case 'batchUpload':
            this.uData = { id: 0, source: 'batchUpload' };
            this.dialogUpload = true;
            break;
          case 'select':
            this.selectColumns = row;
            break;
          case 'printLetters':
            const ids = this.selectColumns.map((item) => {
              return item.id;
            });
            if (ids.length === 0) {
              this.$message.warning('请选择需要打印的函件');
              return;
            }
            const { data } = await api.baseApi({ ids }, 'printLetters', { timeout: 5 * 60 * 1000 });
            window.open(data.url, '_blank');
            break;
          default:
            break;
        }
      },
      refreshTable({ value, refresh }) {
        this.dialogUpload = value;
        if (refresh) {
          this.getTableData();
        }
      },
    },
  };
</script>
