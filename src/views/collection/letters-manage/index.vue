<template>
  <div>
    <search-form ref="search" />
    <div class="table-content">
      <page-operation @action="handleTable" :selectColumns="selectColumns" />
      <page-table @action="handleTable" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
    <dialog-file v-if="dialogUpload" v-model="dialogUpload" :update-row="uData" @input="refreshTable"></dialog-file>
    <dialog-batch-file
      v-if="dialogBatchUpload"
      v-model="dialogBatchUpload"
      :update-row="uData"
      @input="refreshTable"
    ></dialog-batch-file>
    <no-edit-table
      v-if="dialogWaybillStatusData.show"
      v-model="dialogWaybillStatusData.show"
      :dialogData="dialogWaybillStatusData"
    ></no-edit-table>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogFile from './component/DialogFile.vue';
  import DialogBatchFile from './component/DialogBatchFile.vue';
  import NoEditTable from '@/components/NoEditTable/index.vue';
  import api from './constant/api';
  import { COLUMNS_WAYBILL_STATUS } from './constant/columns.jsx';

  export default {
    components: {
      pageTable,
      SearchForm,
      pageOperation,
      DialogForm,
      DialogFile,
      NoEditTable,
      DialogBatchFile,
    },
    data() {
      return {
        dialogShow: false,
        dialogUpload: false,
        dialogBatchUpload: false,
        dialogWaybillStatusData: {
          show: false,
          data: {},
        },
        uData: null,
        selectColumns: [], // 选择打印的列表项
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      ...mapActions('isEnable', ['enableData']),
      ...mapActions('upload', ['exportFile']),

      async handleTable(action, row) {
        const ids = this.selectColumns.map((item) => {
          return item.id;
        });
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
            this.uData = {};
            this.dialogBatchUpload = true;
            break;
          case 'select':
            this.selectColumns = row;
            break;
          case 'printLetters':
            if (ids.length === 0) {
              this.$message.warning('请选择需要打印的函件');
              return;
            }
            const { data } = await api.baseApi({ ids }, 'printLetters', { timeout: 0 });
            data?.forEach((url) => {
              window.open(url, '_blank');
            });
            break;
          case 'exportAddress':
            const params = this.$refs.search.getFormData();
            await this.exportFile({ ...params, typeName: 'letters-manage-export-address' });
            break;
          case 'createOrder':
            if (ids.length === 0) {
              this.$message.warning('请选择需要下单的函件');
              return;
            }
            await api.baseApi(ids, 'createOrder');
            this.$message.success('操作成功');
            this.getTableData();
            break;
          case 'queryWaybill':
            if (ids.length === 0) {
              this.$message.warning('请选择需要查询面单的函件');
              return;
            }
            if (this.selectColumns.some((item) => !item.isSendEms)) {
              this.$message.error('所选数据存在未下单，无法查询');
              return;
            }
            await api.baseApi({ ids }, 'queryWaybill');
            this.$message.success('操作成功');
            this.getTableData();
            break;
          case 'printWaybill':
            if (ids.length === 0) {
              this.$message.warning('请选择需要打印面单的函件');
              return;
            }
            const { data: printWaybillData } = await api.baseApi({ ids }, 'printWaybill');
            window.open(printWaybillData.url, '_blank');
            break;
          case 'trackWaybill':
            this.dialogWaybillStatusData = {
              show: true,
              title: '查询运单状态',
              params: {
                id: row.id,
              },
              columns: COLUMNS_WAYBILL_STATUS,
              showPagination: false,
              typeName: 'track-collection-letter',
              type: 'log',
            };
            break;
          case 'generate':
            await api.baseApi({ id: row.id }, 'generate');
            this.$message.success('操作成功');
            this.getTableData();
            break;
          default:
            break;
        }
      },
      refreshTable({ value, refresh }) {
        this.dialogUpload = value;
        this.dialogBatchUpload = value;
        if (refresh) {
          this.getTableData();
        }
      },
    },
  };
</script>
