<template>
  <div>
    <search-form v-if="showType !== 'dialog'" :showType="showType" />
    <div class="table-content">
      <page-operation @action="handleTable('create')" v-if="showType !== 'dialog'" />
      <page-table @action="handleTable" :showType="showType" :rowData="rowData" :typeName="typeName" />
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
    data() {
      return {
        dialogShow: false,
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
          case 'detail':
            this.uData = { ...row, detail: true };
            this.dialogShow = true;
            break;
          default:
            break;
        }
      },
    },
  };
</script>
