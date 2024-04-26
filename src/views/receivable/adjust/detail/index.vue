<template>
  <div>
    <search-form v-if="showType !== 'dialog'" />
    <div class="table-content">
      <page-operation @behavior="handleTable" v-if="showType !== 'dialog'" />
      <page-table @action="handleTable" :showType="showType" :rowData="rowData" :typeName="typeName" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
    <DialogBatch v-if="dialogBatchData.show" v-model="dialogBatchData.show" :dialogData="dialogBatchData" />
    <DialogDownload v-if="dialogDownloadData.show" v-model="dialogDownloadData.show" :dialogData="dialogDownloadData" />
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogBatch from './component/DialogBatch.vue';
  import DialogDownload from './component/DialogDownload.vue';

  export default {
    props: {
      showType: {
        type: String,
        default: '',
      },
      rowData: {
        type: Object,
        default: () => ({}),
      },
      typeName: {
        type: String,
        default: '',
      },
    },
    components: {
      pageTable,
      SearchForm,
      DialogForm,
      DialogBatch,
      DialogDownload,
      pageOperation,
    },
    data() {
      const dialogOBJ = {};
      ['dialogBatchData', 'dialogDownloadData'].forEach((item) => {
        dialogOBJ[item] = {
          show: false,
          title: '',
          data: {},
        };
      });
      return {
        ...dialogOBJ,
        dialogShow: false,
        uData: null,
      };
    },
    methods: {
      ...mapActions('upload', ['upload', 'exportTemplate']),
      /**
       * @create 新增
       * @edit 修改
       * @delete 删除
       */
      async handleTable(action, row) {
        switch (action) {
          case 'lock':
          case 'receivable':
            this.type = action;
            this.dialogTipShow = true;
            break;
          case 'create':
            this.uData = null;
            this.dialogShow = true;
            break;
          case 'edit':
            this.uData = { ...row, isEdit: true };
            this.dialogShow = true;
            break;
          case 'delete':
            this.enableData({
              params: { id: row.id },
            });
            break;
          case 'download':
            this.dialogDownloadData = {
              ...this.dialogDownloadData,
              data: {
                ...useProject(),
              },
              show: true,
              title: '下载模板',
            };
            break;
          case 'import':
            await this.upload({
              file: row,
              projectId: useProject().projectId,
              configParams: {
                timeout: 5 * 60 * 1000,
                retry: 0,
              },
            });
            this.$store.dispatch(`table/getTableData`);
            break;
          case 'detail':
            this.uData = { ...row, detail: true };
            this.dialogShow = true;
            break;
          case 'batchAdjust':
            this.dialogBatchData = {
              ...this.dialogBatchData,
              data: {
                feeTypeLabel: '基本费',
                ...useProject(),
              },
              show: true,
              title: '批量应收调整',
              type: 'batch',
            };
            break;
          case 'householdAdjust':
            this.dialogBatchData = {
              ...this.dialogBatchData,
              data: {
                feeTypeLabel: '基本费',
                ...useProject(),
              },
              show: true,
              title: '按户调整',
              type: 'household',
            };
            break;
          default:
            break;
        }
      },
    },
  };
</script>
