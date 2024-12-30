<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleEvent" />
      <page-table ref="table" @action="handleEvent" />
    </div>
    <no-edit-table v-if="dialogLogData.show" v-model="dialogLogData.show" :dialogData="dialogLogData"></no-edit-table>
    <dialog-check v-if="dialogCheckData.show" v-model="dialogCheckData.show" :dialogData="dialogCheckData" />
    <dialog-record v-if="dialogRecordData.show" v-model="dialogRecordData.show" />
    <dialog-month-pay v-if="dialogMonthData.show" v-model="dialogMonthData.show" />
    <dialog-mark v-if="dialogMarkData.show" v-model="dialogMarkData.show" :dialogData="dialogMarkData.data" />
    <dialog-refund v-if="dialogRefundData.show" v-model="dialogRefundData.show" :dialogData="dialogRefundData.data" />
    <dialog-Invoicing v-if="dialogInvoicingData.show" v-model="dialogInvoicingData.show" :dialogData="dialogInvoicingData.data" />
    <DialogRefundPreview v-if="previewData.show" v-model="previewData.show" :dialogData="previewData"></DialogRefundPreview>
    <dialog-red v-if="dialogRedData.show" v-model="dialogRedData.show" :dialogData="dialogRedData" @action="handleEvent" />
    <dialog-total-refund-common
      v-if="dialogTotalRefundData.show"
      v-model="dialogTotalRefundData.show"
      :dialogData="dialogTotalRefundData.data"
    ></dialog-total-refund-common>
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
  import { mapActions } from 'vuex';
  import NoEditTable from '@/components/NoEditTable/index.vue';
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import DialogCheck from './component/DialogCheck.vue';
  import DialogRecord from './component/DialogRecord.vue';
  import DialogMonthPay from './component/DialogMonthPay.vue';
  import DialogMark from './component/DialogMark.vue';
  import DialogRefund from './component/DialogRefund.vue';
  import DialogInvoicing from './component/DialogInvoicing.vue';
  import DialogRefundPreview from '@/components/DialogRefundPreview/index.vue';
  import DialogRed from '../detail/component/DialogRed.vue';
  import { useProject } from '@/hooks/event/useProject';
  import DialogReceiptPreview from '@/views/charge/receipt/list/component/DialogPreview.vue';
  import { formatTime } from '@/utils/util.js';

  export default {
    name: 'chargeDetail',
    components: {
      SearchForm,
      pageOperation,
      pageTable,
      NoEditTable,
      DialogCheck,
      DialogRecord,
      DialogMonthPay,
      DialogMark,
      DialogRefund,
      DialogInvoicing,
      DialogRefundPreview,
      DialogRed,
      DialogReceiptPreview,
    },
    data() {
      return {
        dialogLogData: {
          show: false,
          data: {},
        },
        dialogCheckData: {
          show: false,
          title: '',
          data: [],
        },
        dialogRecordData: {
          show: false,
          data: {},
        },
        dialogMonthData: {
          show: false,
          data: {},
        },
        detailVisible: false,
        dialogMarkData: {
          show: false,
          data: {},
        },
        dialogRefundData: {
          show: false,
          data: {},
        },
        dialogInvoicingData: {
          show: false,
          data: {},
        },
        previewData: {
          show: false,
        },
        dialogRedData: {
          show: false,
          data: {},
        },
        dialogTotalRefundData: {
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
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      /**
       * @red 红冲
       * @log 日志
       */
      async handleEvent(type, value) {
        const { checkStatus } = this.$store.state.common.keywords;
        const { checkedAll, exceptArr, selectArr } = this.$refs.table;
        switch (type) {
          case 'search':
            this.getTableData();
            break;
          case 'log':
            this.dialogLogData = {
              show: true,
              params: {
                serialNo: value.no,
              },
              showPagination: false,
              typeName: 'charge-logs',
              type,
            };
            break;
          case 'red':
            this.dialogRedData = {
              data: value,
              show: true,
              title: '作废',
            };
            break;
          case 'examineBatch':
            if (!checkedAll && selectArr.length === 0) {
              this.$message.warning('请选择需要操作的数据');
              return;
            }
            if (checkedAll && checkStatus !== 'NOAPPROVE') {
              this.$message.warning('请先选择审核状态为待审核');
              return;
            }
            this.dialogCheckData = {
              data: selectArr,
              otherData: {
                checkedAll,
                exceptArr,
                keywords: this.$store.state.common.keywords,
              },
              show: true,
              title: '批量审核',
              type: 'examineBatch',
            };
            break;
          case 'examine':
            this.dialogCheckData = {
              data: [value],
              show: true,
              title: '审核',
              type: 'examine',
              width: '300px',
            };
            break;
          case 'reExamineBatch':
            if (!checkedAll && selectArr.length === 0) {
              this.$message.warning('请选择需要操作的数据');
              return;
            }
            if (checkedAll && checkStatus !== 'APPROVED') {
              this.$message.warning('请先选择审核状态为审核通过');
              return;
            }
            this.dialogCheckData = {
              data: selectArr,
              otherData: {
                checkedAll,
                exceptArr,
                keywords: this.$store.state.common.keywords,
              },
              show: true,
              title: '批量反审',
              type: 'reExamineBatch',
            };
            break;
          case 'reExamine':
            this.dialogCheckData = {
              data: [value],
              show: true,
              title: '反审',
              width: '300px',
              type: 'reExamine',
            };
            break;
          case 'addCollectionRecord':
            this.dialogRecordData.show = true;
            break;
          case 'monthCardPay':
            this.dialogMonthData.show = true;
            break;
          case 'update':
            this.dialogMarkData.show = true;
            this.dialogMarkData.data = { ...value };
            break;
          case 'refund':
            if (
              value.checkStatus !== 'APPROVED' &&
              formatTime(value.chargeTime, '{y}-{m}') !== formatTime(new Date(), '{y}-{m}')
            ) {
              return this.$message.warning('对应收款单据需先进行审核');
            }
            this.dialogRefundData.show = true;
            this.dialogRefundData.data = { ...value };
            break;
          case 'invoicing':
            this.dialogInvoicingData = {
              show: true,
              data: value,
            };
            break;
          case 'collectionInvoicing':
            this.previewData = {
              show: true,
              title: '查看收款收据',
              data: {
                no: value?.no,
                type: 'RECEIPT',
              },
            };
            break;
          case 'refundInvoicing':
            this.previewData = {
              show: true,
              title: '查看退款收据',
              data: {
                no: value?.refundSerialNo,
                type: 'RECEIPT',
              },
            };
            break;
          case 'totalRefund':
            this.dialogTotalRefundData = {
              show: true,
              data: {
                ...useProject(),
                apiType: 'park',
              },
            };
            break;
          case 'receiptRemark':
            this.dialogReceiptRemarkData = {
              show: true,
              data: value,
            };
            break;
          case 'reconciliationExport':
            this.dialogReconciliationExportData = {
              show: true,
              data: {
                chargeBusinessTypeList: ['PARK_LOT', 'CAR_CARD', 'PARKING', 'PARK'],
              },
            };
            break;
          case 'receiptPreview':
            this.receiptPreviewData = {
              show: true,
              title: '收据',
              data: {
                no: value?.receiptNo,
                type: 'RECEIPT',
              },
            };
            break;
          default:
            break;
        }
      },
    },
  };
</script>
