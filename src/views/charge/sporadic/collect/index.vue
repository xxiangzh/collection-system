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
    <dialog-new v-if="dialogNewShow" v-model="dialogNewShow"></dialog-new>
    <dialog-refund v-if="dialogRefundShow" v-model="dialogRefundShow" :update-row="rowData"></dialog-refund>
    <dialog-red v-if="dialogRedShow" v-model="dialogRedShow" :update-row="rowData"></dialog-red>
  </div>
</template>

<script>
  // js
  import { mapActions } from 'vuex';
  import { FIELD_LIST } from './constant/searchFields';

  // 组件
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import DialogNew from './component/DialogNew.vue';
  import DialogRefund from './component/DialogRefund.vue';
  import DialogRed from './component/DialogRed.vue';

  export default {
    components: {
      pageTable,
      DialogNew,
      DialogRefund,
      pageOperation,
      DialogRed,
    },
    data() {
      return {
        dialogNewShow: false,
        dialogRefundShow: false,
        dialogRedShow: false,
        rowData: null,

        // ----------------------searchForm-data-------------------------------
        fieldAllList: FIELD_LIST,
        listTypeInfo: {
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
          case 'new':
            this.dialogNewShow = true;
            break;
          case 'refund':
            this.rowData = { ...row, dialogTitle: '退款' };
            this.dialogRefundShow = true;
            break;
          case 'adjust':
            this.rowData = { ...row, dialogTitle: '调账' };
            this.dialogRefundShow = true;
            break;
          case 'red':
            this.rowData = row;
            this.dialogRedShow = true;
            break;
          case 'invoice':
            this.rowData = row;
            this.dialogRefundShow = true;
            break;
          default:
            break;
        }
      },
    },
  };
</script>
