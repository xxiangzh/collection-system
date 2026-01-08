<template>
  <div>
    <search-form @search="handleSearch" ref="searchForm" />
    <div class="table-content">
      <page-operation @action="handleTableClick" />
      <page-table @action="handleTableClick" ref="table" />
    </div>
    <parent-dialog
      v-if="parentDialogShow"
      v-model="parentDialogShow"
      :update-row="parentRow"
      @save="updateFeesCategoriesList"
    ></parent-dialog>
    <child-dialog v-if="childDialogShow" v-model="childDialogShow" :update-row="childRow"></child-dialog>
    <link-dialog v-if="linkDialogShow" v-model="linkDialogShow" :update-row="childRow"></link-dialog>
    <DialogPrice v-if="dialogPriceShow" v-model="dialogPriceShow" :update-row="dialogPriceData" />
    <DialogLinkData v-if="dialogLinkData.show" v-model="dialogLinkData.show" :dialogData="dialogLinkData" />
    <DialogManage v-if="dialogManageShow" v-model="dialogManageShow" />
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import ParentDialog from './component/ParentDialog.vue';
  import ChildDialog from './component/ChildDialog.vue';
  import LinkDialog from './component/LinkDialog.vue';
  import DialogPrice from './component/DialogPrice.vue';
  import DialogLinkData from './component/DialogLinkData.vue';
  import { deleteChildRow } from './service/interactors.js';
  import { childTableTranslators } from './service/translators.js';
  import DialogManage from './component/DialogManage.vue';
  import Api from './service/api';

  export default {
    components: {
      pageTable,
      SearchForm,
      ParentDialog,
      ChildDialog,
      LinkDialog,
      pageOperation,
      DialogPrice,
      DialogLinkData,
      DialogManage,
    },
    data() {
      const dialogOBJ = {};
      ['dialogLinkData'].forEach((item) => {
        dialogOBJ[item] = {
          show: false,
          title: '',
          data: {},
        };
      });
      return {
        ...dialogOBJ,
        parentDialogShow: false,
        childDialogShow: false,
        linkDialogShow: false,
        dialogPriceShow: false,
        parentRow: null,
        childRow: null,
        dialogPriceData: null,
        dialogManageShow: false,
      };
    },
    async mounted() {
      if (Object.values(this.$route.params).length > 0) {
        this.handleTableClick(
          'childEdit',
          childTableTranslators(
            [{ ...this.$route.params, fromPage: 'check', feeRuleId: this.$route.params.feeRuleId / 1 }],
            {}
          )[0]
        );
      }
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
          case 'create':
            this.parentRow = null;
            this.parentDialogShow = true;
            break;
          case 'edit':
            this.parentRow = { ...row, isEdit: true };
            this.parentDialogShow = true;
            break;
          case 'detail':
            this.parentRow = { ...row, detail: true, isEdit: true };
            this.parentDialogShow = true;
            break;
          case 'delete':
            this.deleteData({ id: row.id, text: '您确定是否删除该收费类别?' });
            break;
          case 'createChild':
            this.childRow = {
              categoryId: row.id,
              categoryName: row.name,
              resolve: row.resolve,
              orderBuzCode: row.orderBuzCode,
              isInvoice: row.isInvoice,
              taxCode: row.taxCode,
              taxRate: row.taxRate,
              smallTaxRate: row.smallTaxRate,
            };
            this.childDialogShow = true;
            break;
          case 'childEdit':
            this.childRow = { ...row, isEdit: true };
            this.childDialogShow = true;
            break;
          case 'childDetail':
            this.childRow = { ...row, detail: true, isEdit: true };
            this.childDialogShow = true;
            break;
          case 'childDelete':
            await deleteChildRow(row);
            this.$store.dispatch(`table/getTableData`);
            this.updateFeesCategoriesList();
            break;
          case 'link':
            this.childRow = { ...row };
            this.linkDialogShow = true;
            break;
          case 'priceVersion':
            this.dialogPriceData = { ...row };
            this.dialogPriceShow = true;
            break;
          case 'linkData':
            this.dialogLinkData = {
              show: true,
              title: '关联信息',
              data: row,
            };
            break;
          case 'updateFeesCategoriesList':
            this.updateFeesCategoriesList();
            break;
          case 'manage':
            this.dialogManageShow = true;
            break;
          case 'enable':
            const apiName = row.categoryId ? 'productFrozenSwitch' : 'categoryFrozenSwitch';
            await Api.baseApi({ id: row.id, enabled: row.state === 0 }, apiName);
            this.$message.success('操作成功');
            this.$store.dispatch(`table/getTableData`);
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
