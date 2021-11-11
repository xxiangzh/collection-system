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
      :update-row="parentRow"
      @save="updateFeesCategoriesList"
    ></dialog-modify>
    <dialog-new-type v-if="newDialogShow" v-model="newDialogShow" :update-row="childRow"></dialog-new-type>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogModify from './component/DialogModify.vue';
  import DialogNewType from './component/DialogNewType.vue';
  import { deleteChildRow } from './service/interactors.js';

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
        parentRow: null,
        childRow: null,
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
      handleTableClick(action, row) {
        switch (action) {
          case 'create':
            this.parentRow = null;
            this.newDialogShow = true;
            break;
          case 'createProject':
            this.parentRow = { ...row, isEdit: false };
            this.modifyDialogShow = true;
            break;
          case 'edit':
            console.log('edit');
            this.parentRow = { ...row, isEdit: true };
            this.modifyDialogShow = true;
            break;
          case 'detail':
            this.parentRow = { ...row, detail: true, isEdit: true };
            this.modifyDialogShow = true;
            break;
          case 'delete':
            this.deleteData({ id: row.id });
            break;
          case 'createChild':
            this.childRow = { categoryId: row.id, categoryName: row.name, isEnergy: row.isEnergy, resolve: row.resolve };
            this.newDialogShow = true;
            break;
          case 'childEdit':
            this.childRow = { ...row, isEdit: true };
            this.newDialogShow = true;
            break;
          case 'childDetail':
            this.childRow = { ...row, detail: true, isEdit: true };
            this.newDialogShow = true;
            break;
          case 'childDelete':
            deleteChildRow(row);
            this.updateFeesCategoriesList();
            break;
          case 'link':
            this.childRow = { ...row };
            this.linkDialogShow = true;
            break;
          default:
            break;
        }
      },

      // 保存后，更新筛选项收费类型
      updateFeesCategoriesList() {
        this.$refs.searchForm.getFeesCategoriesList();
      },
    },
  };
</script>

<style>
  .charge-textarea {
    height: 20px;
  }
</style>
