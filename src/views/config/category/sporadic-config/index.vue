<!--
 * @Author: your name
 * @Date: 2021-12-01 17:57:32
 * @LastEditTime: 2021-12-29 20:38:20
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \elm-secondaryg:\project\PC\collection-system\src\views\config\category\sporadic-config\index.vue
-->
<template>
  <div>
    <search-form @search="handleSearch" ref="searchForm" />
    <div class="table-content">
      <page-operation @action="handleTableClick" />
      <page-table @action="handleTableClick" ref="table" />
    </div>
    <dialog-modify
      v-if="modifyDialogShow"
      v-model="modifyDialogShow"
      :update-row="rowData"
      @save="updateFeesCategoriesList"
    ></dialog-modify>
    <dialog-new-type v-if="newDialogShow" v-model="newDialogShow" :update-row="rowData"></dialog-new-type>
    <DialogManage v-if="dialogManageShow" v-model="dialogManageShow" isOdd />
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  // import { getRandomCode } from '@/api/common';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogModify from './component/DialogModify.vue';
  import DialogNewType from './component/DialogNewType.vue';
  import { deleteChildRow } from './service/interactors.js';
  import DialogManage from '../basic/component/DialogManage.vue';

  export default {
    components: {
      pageTable,
      SearchForm,
      DialogModify,
      DialogNewType,
      pageOperation,
      DialogManage,
    },
    data() {
      return {
        modifyDialogShow: false,
        newDialogShow: false,
        rowData: null,
        dialogManageShow: false,
      };
    },
    methods: {
      ...mapActions('deletes', ['deleteData']),
      handleSearch() {
        this.$refs.table.toggleRowExpansion();
      },
      /**
       * @create 新增
       * @edit 修改
       * @delete 删除
       */
      async handleTableClick(action, row) {
        switch (action) {
          case 'create-category':
            // const { data: code } = await getRandomCode();
            // this.rowData = {
            //   code,
            // };
            this.rowData = { isEdit: false };
            this.newDialogShow = true;
            break;
          case 'edit-category':
            this.rowData = { ...row, name: row.name, isEdit: true };
            this.newDialogShow = true;
            break;
          case 'create-product':
            // const { data } = await getRandomCode();
            this.rowData = {
              categoryId: row.id,
              categoryName: row.name,
              // code: data,
              isEdit: false,
              resolve: row.resolve,
            };
            this.modifyDialogShow = true;
            break;
          case 'edit-product':
            console.log(row, 'row');
            this.rowData = { ...row, isEdit: true };
            this.modifyDialogShow = true;
            break;
          case 'childDelete':
            await deleteChildRow(row);
            // await this.$store.dispatch(`table/getTableData`);
            break;
          case 'manage':
            this.dialogManageShow = true;
            break;
          default:
            break;
        }
      },

      // 保存后，更新筛选项收费类型
      updateFeesCategoriesList() {
        this.$refs.searchForm.getTableList();
      },
    },
  };
</script>

<style>
  .charge-textarea {
    height: 20px;
  }
</style>
