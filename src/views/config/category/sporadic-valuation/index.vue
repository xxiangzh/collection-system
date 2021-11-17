<!--
 * @Author: wyf
 * @Date: 2021-10-12 10:54:31
 * @LastEditTime: 2021-11-15 13:50:10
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
    <dialog-allot v-if="dialogAllotShow" v-model="dialogAllotShow" :update-row="confirmData"></dialog-allot>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
  </div>
</template>

<script>
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogAllot from './component/DialogAllot.vue';

  export default {
    components: {
      pageTable,
      SearchForm,
      DialogForm,
      pageOperation,
      DialogAllot,
    },
    data() {
      return {
        dialogShow: false,
        dialogAllotShow: false,
        uData: null,
        confirmData: {},
      };
    },
    methods: {
      /**
       * @reveive 生成应收
       * @share 分摊计算
       */
      handleTable(action, rowData) {
        switch (action) {
          case 'reveive':
            this.$refs.searchForm.getShareStatistics();
            if (JSON.stringify(this.confirmData) !== '{}') {
              this.dialogAllotShow = true;
            }
            break;
          case 'allot':
            this.uData = { ...rowData };
            this.dialogAllotShow = true;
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
