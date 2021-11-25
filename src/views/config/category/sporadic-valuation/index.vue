<!--
 * @Author: wyf
 * @Date: 2021-10-12 10:54:31
 * @LastEditTime: 2021-11-25 13:36:58
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\views\receivable\share-detail\index.vue
-->
<template>
  <div>
    <search-form ref="searchForm" :listTypeInfo="listTypeInfo" />
    <div class="table-content">
      <page-operation @behavior="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <dialog-allot v-if="dialogAllotShow" v-model="dialogAllotShow" :update-row="rowData"></dialog-allot>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :listTypeInfo="listTypeInfo" :update-row="rowData"></dialog-form>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { getRandomCode } from '@/api/common';
  import { OR } from '@/enums/commonEnum';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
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
        rowData: null,
        randomCode: '',
        listTypeInfo: {
          categoryList: {},
          enableList: OR,
          valuationTypeList: {},
          priceList: {},
        },
      };
    },
    mounted() {
      this.init();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        // 收费类别
        this.listTypeInfo.categoryList = await this.getSelectData({
          apiName: 'getSporadicCategoryList',
          params: {}, // 接口问题 不可用默认的空字符串
          alias: {
            label: 'categoryName',
            value: 'categoryId',
          },
        });
      },

      // 获取弹窗中下拉框的数据
      async getDialogSelect() {
        // 计价方式
        this.listTypeInfo.valuationTypeList = await useDictionary('CALPMT');
        console.log(this.listTypeInfo.valuationTypeList);
        // 单价列表
        this.listTypeInfo.unitList = await useDictionary('CSTUT');
      },

      async getRandomCode() {
        const { data } = await getRandomCode();
        this.randomCode = data;
      },

      /**
       * @reveive 生成应收
       * @share 分摊计算
       */
      async handleTable(action, rowData) {
        switch (action) {
          case 'add':
            await this.getRandomCode();
            await this.getDialogSelect();
            this.dialogShow = true;
            this.rowData = { code: this.randomCode, isEdit: false };
            break;
          case 'edit':
            await this.getDialogSelect();
            this.rowData = { ...rowData, isEdit: true };
            this.dialogShow = true;
            break;
          case 'allot':
            this.rowData = { ...rowData };
            this.dialogAllotShow = true;
            break;
          default:
            break;
        }
      },
    },
  };
</script>
