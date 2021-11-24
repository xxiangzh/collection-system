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
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { getRandomCode } from '@/api/common';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogModify from './component/DialogModify.vue';
  import DialogNewType from './component/DialogNewType.vue';

  export default {
    components: {
      pageTable,
      SearchForm,
      DialogModify,
      DialogNewType,
      pageOperation,
    },
    data() {
      return {
        modifyDialogShow: false,
        newDialogShow: false,
        rowData: null,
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
            this.rowData = null;
            this.newDialogShow = true;
            break;
          case 'edit-category':
            this.rowData = { ...row, name: row.categoryName, isEdit: true };
            this.newDialogShow = true;
            break;
          case 'create-product':
            const { data } = await getRandomCode();
            this.rowData = { categoryId: row.id, categoryName: row.categoryName, code: data, isEdit: false };
            this.modifyDialogShow = true;
            break;
          case 'edit-product':
            console.log(row, 'row');
            this.rowData = { ...row, isEdit: true };
            this.modifyDialogShow = true;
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
