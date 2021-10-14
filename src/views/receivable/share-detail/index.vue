<!--
 * @Author: wyf
 * @Date: 2021-10-12 10:54:31
 * @LastEditTime: 2021-10-14 11:04:02
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\views\receivable\share-detail\index.vue
-->
<template>
  <div>
    <search-form ref="searchForm" @statistics="getStatistics" />
    <div class="table-content">
      <page-operation @behavior="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <dialog-confirm v-if="dialogConfirmShow" v-model="dialogConfirmShow" :update-row="confirmData"></dialog-confirm>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
  </div>
</template>

<script>
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogConfirm from './component/DialogConfirm.vue';

  export default {
    components: {
      pageTable,
      SearchForm,
      DialogForm,
      pageOperation,
      DialogConfirm,
    },
    data() {
      return {
        dialogShow: false,
        dialogConfirmShow: false,
        uData: null,
        confirmData: {},
      };
    },
    methods: {
      /**
       * @reveive 生成应收
       * @share 分摊计算
       */
      handleTable(action) {
        switch (action) {
          case 'reveive':
            this.$refs.searchForm.getShareStatistics();
            if (JSON.stringify(this.confirmData) !== '{}') {
              console.log(this.confirmData, 'this.confirmData');
              this.dialogConfirmShow = true;
            }
            break;
          case 'share':
            this.uData = { ...this.$refs.searchForm.formData.data };
            this.dialogShow = true;
            break;
          default:
            break;
        }
      },
      getStatistics(val) {
        this.confirmData = val;
      },
    },
  };
</script>
