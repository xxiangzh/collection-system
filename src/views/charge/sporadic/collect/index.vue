<template>
  <div>
    <search-form-prefix
      :field-list="formData.fieldList"
      :list-type-info="listTypeInfo"
      :data="formData.data"
      @handleEvent="handleEvent"
      @init="init"
    />
    <div class="table-content">
      <page-operation @action="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <dialog-new v-if="dialogNewShow" v-model="dialogNewShow"></dialog-new>
    <no-edit-table v-if="dialogLogData.show" v-model="dialogLogData.show" :dialogData="dialogLogData"></no-edit-table>
    <dialog-refund v-if="dialogRefundShow" v-model="dialogRefundShow" :update-row="rowData"></dialog-refund>
    <dialog-mark v-if="dialogMarkShow" v-model="dialogMarkShow" :dialogData="rowData"></dialog-mark>
    <DialogRefundPreview v-if="previewData.show" v-model="previewData.show" :dialogData="previewData"></DialogRefundPreview>
    <dialog-transfer-other-room
      v-if="dialogTransferOtherRoomShow"
      v-model="dialogTransferOtherRoomShow"
      :update-row="rowData"
    ></dialog-transfer-other-room>
    <dialog-total-refund-common
      v-if="dialogTotalRefundData.show"
      v-model="dialogTotalRefundData.show"
      :dialogData="dialogTotalRefundData.data"
    ></dialog-total-refund-common>
    <dialog-red v-if="dialogRedData.show" v-model="dialogRedData.show" :dialogData="dialogRedData" />
    <dialog-receipt-remark
      v-if="dialogReceiptRemarkData.show"
      v-model="dialogReceiptRemarkData.show"
      :updateRow="dialogReceiptRemarkData.data"
    ></dialog-receipt-remark>
    <dialogReconciliationExport
      v-if="dialogReconciliationExportData.show"
      v-model="dialogReconciliationExportData.show"
      :updateRow="dialogReconciliationExportData.data"
    ></dialogReconciliationExport>
    <dialog-receipt-preview
      v-if="receiptPreviewData.show"
      v-model="receiptPreviewData.show"
      :dialogData="receiptPreviewData"
    ></dialog-receipt-preview>
  </div>
</template>

<script>
  // js
  import { mapActions } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { useProject } from '@/hooks/event/useProject';
  import { FIELD_LIST } from './constant/searchFields';
  import { COLUMNS_DETAIL } from './constant/columns';
  import { customerStatusList, OR, validStatusList } from '@/enums/commonEnum';

  // 组件
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import DialogNew from './component/DialogNew.vue';
  import DialogRefund from './component/DialogRefund.vue';
  import DialogMark from './component/DialogMark.vue';
  import DialogRefundPreview from '@/components/DialogRefundPreview/index.vue';
  import DialogTransferOtherRoom from './component/DialogTransferOtherRoom.vue';
  import DialogRed from './component/DialogRed.vue';
  import DialogReceiptPreview from '@/views/charge/receipt/list/component/DialogPreview.vue';

  export default {
    components: {
      pageTable,
      DialogNew,
      DialogRefund,
      pageOperation,
      DialogMark,
      DialogRefundPreview,
      DialogTransferOtherRoom,
      DialogRed,
      DialogReceiptPreview,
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
        previewData: {
          show: false,
        },
        dialogTotalRefundData: {
          show: false,
          data: {},
        },
        dialogRedData: {
          show: false,
          data: {},
        },
        dialogReceiptRemarkData: {
          show: false,
          data: {},
        },
        dialogReconciliationExportData: {
          show: false,
          data: {},
        },
        receiptPreviewData: {
          show: false,
          data: {},
        },

        // ----------------------searchForm-data-------------------------------
        listTypeInfo: {
          paywayList: [], // 支付渠道
          approveList: [], // 审批状态
          buildingsList: [],
          customerStatusList,
          validStatusList,
          chargeChannelTypeList: [],
          categoryList: [],
          orList: OR,
          productList: [],
        },
        formData: {
          ref: null,
          data: {
            buildingIdList: [],
            dataMigrationFlag: false, // 数据迁移标志
            chargeChannelList: [],
            categoryIdList: [],
            isValid: true,
            productIdList: [],
          },
          rules: {},
          fieldList: FIELD_LIST,
        },
      };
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
          case 'invoicing':
            this.previewData = {
              show: true,
              title: '查看收据',
              data: {
                no: row?.no,
                type: 'RECEIPT',
              },
            };
            break;
          case 'transferOtherRoom':
            this.rowData = { ...row };
            this.dialogTransferOtherRoomShow = true;
            break;
          case 'totalRefund':
            this.dialogTotalRefundData = {
              show: true,
              data: {
                ...useProject(),
                apiType: 'odd',
              },
            };
            break;
          case 'cancel':
            this.dialogRedData = {
              data: { ...row },
              show: true,
              title: '作废',
            };
            break;
          case 'receiptRemark':
            this.dialogReceiptRemarkData = {
              show: true,
              data: row,
            };
            break;
          case 'reconciliationExport':
            this.dialogReconciliationExportData = {
              show: true,
              data: {
                chargeBusinessTypeList: ['ODD'],
              },
            };
            break;
          case 'receiptPreview':
            this.receiptPreviewData = {
              show: true,
              title: '收据',
              data: {
                no: row?.receiptNo,
                type: 'RECEIPT',
              },
            };
            break;
          default:
            break;
        }
      },

      // ------------------searchForm-methods--------------

      // 获取下拉框数据
      async getSelect(projectId) {
        const [buildingsList] = await Promise.all([
          this.getSelectData({
            apiName: 'buildingsList',
            params: { projectId },
          }),
        ]);
        this.listTypeInfo = { ...this.listTypeInfo, buildingsList };
        // 重置参数
        this.formData.data = {
          ...this.formData.data,
          buildingIdList: [],
        };
      },
      async getSelect1(projectId) {
        const [productList] = await Promise.all([
          this.getSelectData({
            apiName: 'productListSimple',
            alias: { label: 'productName', value: 'productId' },
            params: { projectId, categoryIdList: this.formData.data.categoryIdList, orderBuzCodeList: ['03'] },
          }),
        ]);
        this.listTypeInfo = { ...this.listTypeInfo, productList };
        // 重置参数
        this.formData.data = {
          ...this.formData.data,
          productIdList: [],
        };
      },
      async init() {
        const [paywayList, approveList, chargeChannelTypeList, categoryList] = await Promise.all([
          this.getSelectData({
            apiName: 'paywayList',
            alias: { label: 'name', value: 'code' },
          }),
          useDictionary('APPRST'),
          useDictionary('CHRCHL'),
          this.getSelectData({
            apiName: 'categoryListSimple',
            alias: { label: 'name', value: 'id' },
            params: {
              orderBuzCodeList: ['03'],
            },
          }),
          this.getSelect(useProject().projectId),
          this.getSelect1(useProject().projectId),
        ]);
        this.listTypeInfo = { ...this.listTypeInfo, paywayList, approveList, chargeChannelTypeList, categoryList };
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
          case 'projectId':
            this.getSelect(val);
            this.getSelect1(val);
            break;
          case 'categoryIdList':
            this.getSelect1(this.formData.data.projectId);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
