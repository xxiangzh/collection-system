<template>
  <div>
    <search-form-prefix
      :field-list="formData.fieldList"
      :list-type-info="listTypeInfo"
      :data="formData.data"
      @handleEvent="handleEvent"
    />
    <div class="table-content">
      <page-operation @action="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <dialog-new v-if="dialogNewShow" v-model="dialogNewShow"></dialog-new>
    <no-edit-table v-if="dialogLogData.show" v-model="dialogLogData.show" :dialogData="dialogLogData"></no-edit-table>
    <dialog-refund v-if="dialogRefundShow" v-model="dialogRefundShow" :update-row="rowData"></dialog-refund>
    <dialog-mark v-if="dialogMarkShow" v-model="dialogMarkShow" :dialogData="rowData"></dialog-mark>
    <dialog-transfer-other-room
      v-if="dialogTransferOtherRoomShow"
      v-model="dialogTransferOtherRoomShow"
      :update-row="rowData"
    ></dialog-transfer-other-room>
  </div>
</template>

<script>
  // js
  import { mapActions } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { FIELD_LIST } from './constant/searchFields';
  import { COLUMNS_DETAIL } from './constant/columns';
  import { customerStatusList } from '@/enums/commonEnum';

  // 组件
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import DialogNew from './component/DialogNew.vue';
  import DialogRefund from './component/DialogRefund.vue';
  import DialogMark from './component/DialogMark.vue';
  import DialogTransferOtherRoom from '../collect/component/DialogTransferOtherRoom.vue';

  export default {
    components: {
      pageTable,
      DialogNew,
      DialogRefund,
      pageOperation,
      DialogMark,
      DialogTransferOtherRoom,
    },
    data() {
      return {
        dialogNewShow: false,
        dialogRefundShow: false,
        dialogRedShow: false,
        dialogMarkShow: false,
        dialogTransferOtherRoomShow: false,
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
          paywayList: [], // 支付渠道
          approveList: [], // 审批状态
          customerStatusList,
          chargeChannelTypeList: [],
        },
        formData: {
          ref: null,
          data: {
            chargeChannelList: [],
          },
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
                serialNo: row.no,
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
                serialNo: row.no,
              },
              type: action,
              columns: COLUMNS_DETAIL,
              showPagination: false,
              typeName: 'view-charge-odd-detail',
              width: '1200px',
            };
            break;
          case 'update':
            this.rowData = { ...row };
            this.dialogMarkShow = true;
            break;
          case 'transferOtherRoom':
            this.rowData = { ...row };
            this.dialogTransferOtherRoomShow = true;
            break;
          default:
            break;
        }
      },

      // ------------------searchForm-methods--------------

      // 获取下拉框数据
      async init() {
        const [paywayList, approveList, chargeChannelTypeList] = await Promise.all([
          this.getSelectData({
            apiName: 'paywayList',
            alias: { label: 'name', value: 'code' },
          }),
          useDictionary('APPRST'),
          useDictionary('CHRCHL'),
        ]);
        this.listTypeInfo = { ...this.listTypeInfo, paywayList, approveList, chargeChannelTypeList };
      },
      handleEvent(ev, val) {
        switch (ev) {
          case 'chargeTime':
            if (!val) {
              this.$set(this.formData.data, 'chargeTimeStart', undefined);
              this.$set(this.formData.data, 'chargeTimeEnd', undefined);
              return;
            }
            this.$set(this.formData.data, 'chargeTimeStart', val[0]);
            this.$set(this.formData.data, 'chargeTimeEnd', val[1]);
            break;
          case 'businessMonth':
            this.formData.data.businessMonth = `${val}-01`;
            break;
          default:
            break;
        }
      },
    },
  };
</script>
