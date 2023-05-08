<!--
 * @Author: your name
 * @Date: 2021-10-29 09:26:25
 * @LastEditTime: 2021-11-05 16:53:12
 * @LastEditors: your name
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \collection-system\src\views\charge\collecting\manage\index.vue
-->
<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @behavior="handleTable" />
      <page-table @action="handleTable" />
    </div>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import pageTable from './component/Table.vue';
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';

  export default {
    components: {
      pageTable,
      SearchForm,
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
      ...mapActions('upload', ['exportFile']),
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
          case 'export':
            this.exportFile();
            break;
          default:
            break;
        }
      },
    },
  };
</script>
