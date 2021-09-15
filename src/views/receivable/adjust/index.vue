<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @behavior="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
    <dialog-tip v-if="dialogTipShow" v-model="dialogTipShow" :type="type"></dialog-tip>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogTip from './component/DialogTip.vue';

  export default {
    components: {
      pageTable,
      SearchForm,
      DialogForm,
      DialogTip,
      pageOperation,
    },
    data() {
      return {
        dialogShow: false,
        uData: null,
        dialogTipShow: false,
        type: '',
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
