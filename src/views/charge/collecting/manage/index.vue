<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @behavior="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
    <dialog-tip v-if="dialogTipShow" v-model="dialogTipShow" :type="uData.type"></dialog-tip>
  </div>
</template>

<script>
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
        dialogTipShow: false,
        uData: null,
      };
    },
    methods: {
      /**
       * @create 新增
       * @edit 修改
       * @delete 删除
       */
      handleTable(action, row) {
        console.log(action, row);
        switch (action) {
          case 'offer': // 批量报盘
            this.dialogTipShow = true;
            this.uData = { type: action };
            break;
          case 'counteroffer': // 批量回盘
            this.dialogTipShow = true;
            this.uData = { type: action };
            break;
          default:
            break;
        }
      },
    },
  };
</script>
