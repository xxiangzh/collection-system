<template>
  <div>
    <search-form-prefix
      :field-list="formData.fieldList"
      :list-type-info="listTypeInfo"
      :data="formData.data"
      @handleEvent="handleEvent"
    />
    <div class="table-content">
      <el-button type="primary" @click="dialogPayData.show = true">小狐仙</el-button>
      <page-operation @action="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <dialog-new v-if="dialogNewShow" v-model="dialogNewShow" @showPayDialog="showPayDialog"></dialog-new>
    <no-edit-table v-if="dialogLogData.show" v-model="dialogLogData.show" :dialogData="dialogLogData"></no-edit-table>
    <dialog-refund v-if="dialogRefundShow" v-model="dialogRefundShow" :update-row="rowData"></dialog-refund>
    <dialog-pay v-if="dialogPayData.show" v-model="dialogPayData.show" :update-row="dialogPayData"></dialog-pay>
  </div>
</template>

<script>
  // js
  import { mapActions } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { FIELD_LIST } from './constant/searchFields';
  import { COLUMNS_DETAIL } from './constant/columns';

  // 组件
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import DialogNew from './component/DialogNew.vue';
  import DialogRefund from './component/DialogRefund.vue';
  import DialogPay from './component/DialogPay.vue';

  export default {
    components: {
      pageTable,
      DialogNew,
      DialogRefund,
      pageOperation,
      DialogPay,
    },
    data() {
      return {
        dialogNewShow: false,
        dialogRefundShow: false,
        dialogRedShow: false,
        rowData: null,
        dialogLogData: {
          show: false,
          data: {},
        },
        dialogPayData: {
          show: false,
        },

        // ----------------------searchForm-data-------------------------------
        listTypeInfo: {
          payingChannelList: [], // 支付渠道
          approveList: [], // 审批状态
        },
        formData: {
          ref: null,
          data: {},
          rules: {},
          fieldList: FIELD_LIST,
        },
      };
    },
    created() {
      this.init();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      /**
       * @new 新增收款
       * @refund 退款
       * @log 日志
       */
      handleTable(action, row) {
        switch (action) {
          case 'new':
            this.dialogNewShow = true;
            break;
          case 'refund':
            this.rowData = { ...row };
            this.dialogRefundShow = true;
            break;
          case 'log':
            this.dialogLogData = {
              show: true,
              params: {
                id: row.id,
              },
              showPagination: false,
              typeName: 'charge-logs',
            };
            break;
          case 'detail':
            this.dialogLogData = {
              show: true,
              title: '查看收费详情',
              params: {
                data: row.no,
              },
              columns: COLUMNS_DETAIL,
              showPagination: false,
              typeName: 'view-charge-odd-detail',
              width: '1200px',
            };
            break;
          default:
            break;
        }
      },

      // 打开支付弹窗
      showPayDialog(data) {
        console.log(data, 'data');
        this.dialogPayData = {
          show: true,
          ...data,
        };
      },

      // ------------------searchForm-methods--------------

      // 获取下拉框数据
      async init() {
        this.listTypeInfo.payingChannelList = await useDictionary('PAYCHL');
        this.listTypeInfo.approveList = await useDictionary('APPRST');
      },
      handleEvent(ev, val) {
        switch (ev) {
          case 'chargeTime':
            this.$set(this.formData.data, 'chargeTimeStart', val[0]);
            this.$set(this.formData.data, 'chargeTimeEnd', val[1]);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
