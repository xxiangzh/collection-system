<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @behavior="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
    <!-- <DialogBatch v-if="dialogBatchData.show" v-model="dialogBatchData.show" :dialogData="dialogBatchData" /> -->
    <BatchBySpaceDialog
      v-if="dialogBatchData.show"
      v-model="dialogBatchData.show"
      :dialogData="dialogBatchData"
      @getRightTable="getRightTable"
      @onSubmit="onBatchSubmit"
    />
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import BatchBySpaceDialog from '@/components/BatchBySpaceDialog/index.vue';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogForm from './component/DialogForm.vue';
  import Api from './service/api';
  // import DialogBatch from './component/DialogBatch.vue';

  export default {
    components: {
      pageTable,
      SearchForm,
      DialogForm,
      // DialogBatch,
      BatchBySpaceDialog,
      pageOperation,
    },
    data() {
      const dialogOBJ = {};
      ['dialogBatchData'].forEach((item) => {
        dialogOBJ[item] = {
          show: false,
          title: '',
          type: 'receivable',
          feeTypeLabel: '基本费',
          data: {},
          rightTableData: [],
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
      async getRightTable(value) {
        const { data } = await Api.baseApi({ ...value, projectId: useProject().projectId }, 'batchAdustList');
        this.dialogBatchData.rightTableData = data;
      },
      async onBatchSubmit(list) {
        const params = list.filter((i) => i.amount > 0 && i.adjustAmount > 0);
        await Api.baseApi({ productList: params }, 'batchSave');
        this.$message.success('提交成功');
        this.dialogBatchData.show = false;
        this.$store.dispatch(`table/getTableData`);
      },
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
            this.exportTemplate();
            break;
          case 'import':
            await this.upload({
              file: row,
              projectId: useProject().projectId,
            });
            this.$store.dispatch(`table/getTableData`);
            break;
          case 'detail':
            this.uData = { ...row, detail: true };
            this.dialogShow = true;
            break;
          case 'batchReduce':
            this.dialogBatchData = {
              ...this.dialogBatchData,
              show: true,
              title: '批量减免',
            };
            break;
          default:
            break;
        }
      },
    },
  };
</script>
