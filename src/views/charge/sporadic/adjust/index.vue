<template>
  <div>
    <search-form-prefix
      :field-list="formData.fieldList"
      :list-type-info="listTypeInfo"
      :data="formData.data"
      labelWidth="110px"
    />
    <div class="table-content">
      <page-operation @action="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <dialog-refund v-if="dialogShow" v-model="dialogShow" :update-row="rowData"></dialog-refund>
  </div>
</template>

<script>
  // js
  import { mapActions } from 'vuex';
  import { FIELD_LIST } from './constant/searchFields';

  // 组件
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import DialogRefund from './component/DialogRefund.vue';

  export default {
    components: {
      pageTable,
      DialogRefund,
      pageOperation,
    },
    data() {
      return {
        dialogShow: false,
        rowData: null,

        // ----------------------searchForm-data-------------------------------
        listTypeInfo: {
          // deductionList: DEDUCTION_LIST, // 违约类型
          companyList: [], // 公司名称
          cityList: [],
          projectManageList: [], // 项管中心
          buildingsList: [], // 楼栋单元
          feeList: [], // 收费类别
          projectList: [],
        },
        formData: {
          ref: null,
          data: {
            buildingId: '',
            roomNo: '',
            receivableId: '',
            productId: '',
            isDeduction: '',
            customerName: '',
            projectId: '',
          },
          rules: {},
          fieldList: FIELD_LIST,
        },
      };
    },
    created() {},
    methods: {
      ...mapActions('selects', ['getSelectData']),
      /**
       * @new 新增
       * @refund 退款
       * @reduction 调账
       * @reduction 红冲
       * @reduction 开票
       */
      handleTable(action, row) {
        switch (action) {
          case 'refund':
            this.rowData = { ...row, type: 'refund' };
            this.dialogShow = true;
            break;
          case 'red':
            this.rowData = { ...row, type: 'red' };
            this.dialogShow = true;
            break;
          default:
            break;
        }
      },

      // ------------------searchForm-methods--------------
    },
  };
</script>
