<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
    <dialog-batch v-if="dialogBatchShow" v-model="dialogBatchShow"></dialog-batch>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogBatch from './component/DialogBatch.vue';

  export default {
    components: {
      pageTable,
      SearchForm,
      DialogForm,
      DialogBatch,
      pageOperation,
    },
    data() {
      return {
        dialogShow: false,
        dialogBatchShow: false,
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
          case 'reduction':
            this.uData = row;
            this.dialogShow = true;
            break;
          case 'batch-reduction':
            // this.uData = { ...row, isEdit: true };
            this.dialogBatchShow = true;
            break;
          // case 'delete':
          //   this.enableData({
          //     params: { id: row.id },
          //   });
          //   break;
          // case 'detail':
          //   this.uData = { ...row, detail: true };
          //   this.dialogShow = true;
          //   break;
          default:
            break;
        }
      },
    },
  };
</script>
