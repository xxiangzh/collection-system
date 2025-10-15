<template>
  <div>
    <search-form ref="search" v-if="showType !== 'dialog'" />
    <div class="table-content">
      <page-operation @action="handleEvent" v-if="showType !== 'dialog'" />
      <page-table @action="handleEvent" ref="table" :showType="showType" :rowData="rowData" :typeName="typeName" />
    </div>
    <no-edit-table v-if="dialogLogData.show" v-model="dialogLogData.show" :dialogData="dialogLogData"></no-edit-table>
    <dialog-check
      v-if="dialogCheckData.show"
      v-model="dialogCheckData.show"
      :dialogData="dialogCheckData"
      @success="$refs.table.reset()"
    />
    <dialog-detail v-if="dialogDetailData.show" v-model="dialogDetailData.show" :dialogData="dialogDetailData" />
    <dialog-Invoicing
      v-if="dialogInvoicingData.show"
      v-model="dialogInvoicingData.show"
      :dialogData="dialogInvoicingData.data"
    ></dialog-Invoicing>
    <dialog-voucher v-if="dialogVoucher.show" v-model="dialogVoucher.show" :updateRow="dialogVoucher.data"></dialog-voucher>
    <dialog-red v-if="dialogRedData.show" v-model="dialogRedData.show" :dialogData="dialogRedData" @action="handleEvent" />
    <dialog-red-new
      v-if="dialogNewRedData.show"
      v-model="dialogNewRedData.show"
      :dialogData="dialogNewRedData"
      @action="handleEvent"
    />
    <dialog-cancel-red
      v-if="dialogCancelRedData.show"
      v-model="dialogCancelRedData.show"
      :dialogData="dialogCancelRedData"
      @action="handleEvent"
    />
    <DialogCancelBefore
      v-if="dialogCancelBeforeData.show"
      v-model="dialogCancelBeforeData.show"
      :dialogData="dialogCancelBeforeData"
    />
    <DialogMark v-if="dialogMarkData.show" v-model="dialogMarkData.show" :dialogData="dialogMarkData" />
    <dialog-receipt-preview-all
      v-if="previewData.show"
      v-model="previewData.show"
      :dialogData="previewData"
    ></dialog-receipt-preview-all>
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
    <dialog-cancel-batch
      v-if="dialogCancelBatchData.show"
      v-model="dialogCancelBatchData.show"
      :dialogData="dialogCancelBatchData"
      @action="handleEvent"
    />
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import NoEditTable from '@/components/NoEditTable/index.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogInvoicing from './component/DialogInvoicing.vue';
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import DialogDetail from './component/DialogDetail.vue';
  import DialogCheck from './component/DialogCheck.vue';
  import DialogVoucher from './component/DialogVoucher.vue';
  import DialogRed from './component/DialogRed.vue';
  import DialogRedNew from './component/DialogRedNew.vue';
  import DialogCancelRed from './component/DialogCancelRed.vue';
  import DialogCancelBefore from './component/DialogCancelBefore.vue';
  import DialogMark from './component/DialogMark.vue';
  import { fetch } from './service/interactors';
  import DialogReceiptPreviewAll from './component/DialogReceiptPreview.vue';
  import DialogReceiptPreview from '@/views/charge/receipt/list/component/DialogPreview.vue';
  import DialogCancelBatch from './component/DialogCancelBatch.vue';

  export default {
    name: 'chargeDetail',
    props: {
      showType: {
        type: String,
        default: '',
      },
      rowData: {
        type: Object,
        default: () => ({}),
      },
      typeName: {
        type: String,
        default: '',
      },
    },
    components: {
      SearchForm,
      pageOperation,
      pageTable,
      DialogDetail,
      NoEditTable,
      DialogCheck,
      DialogInvoicing,
      DialogVoucher,
      DialogRed,
      DialogRedNew,
      DialogCancelRed,
      DialogCancelBefore,
      DialogMark,
      DialogReceiptPreviewAll,
      DialogReceiptPreview,
      DialogCancelBatch,
    },
    data() {
      return {
        dialogCancelBeforeData: {
          show: false,
          title: '',
          data: {},
        },
        dialogRedData: {
          show: false,
          data: {},
        },
        dialogLogData: {
          show: false,
          data: {},
        },
        dialogDetailData: {
          show: false,
          data: {},
        },
        dialogCheckData: {
          show: false,
          title: '',
          data: [],
        },
        dialogInvoicingData: {
          show: false,
          data: {},
        },
        dialogVoucher: {
          show: false,
          data: {},
        },
        dialogNewRedData: {
          show: false,
          data: {},
        },
        dialogCancelRedData: {
          show: false,
          data: {},
        },
        dialogMarkData: {
          show: false,
          data: {},
        },
        previewData: {
          show: false,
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
        dialogCancelBatchData: {
          show: false,
          data: {},
        },
      };
    },
    methods: {
      ...mapActions('upload', ['exportFile']),
      /**
       * @red 红冲
       * @log 日志
       * @detail 详情
       * @invoicing 开收据
       */
      async handleEvent(type, value) {
        const { chargeTime, checkStatus } = this.$store.state.common.keywords;
        const { checkedAll, exceptArr, selectArr } = this.$refs.table;

        switch (type) {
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
          case 'detail':
            this.dialogDetailData = {
              show: true,
              title: '收费项清单',
              data: value,
            };
            break;
          case 'serialNo':
            this.$refs.search.formData.data.serialNo = value.sourceSerialNo;
            this.$refs.search.searchFun({ serialNo: value.sourceSerialNo });
            break;
          case 'red':
            this.dialogNewRedData = {
              data: value,
              show: true,
              title: '红冲确认',
              type: 'redHedgePage',
            };
            break;
          case 'cancel':
            const elseFun = () => {
              this.dialogNewRedData = {
                data: value,
                show: true,
                title: '作废',
                type: 'invalidPage',
              };
            };
            if (value.chargeBusinessType === 'ODD') {
              this.dialogRedData = {
                data: value,
                show: true,
                title: '作废',
              };
            } else {
              try {
                const { invalidCheckList = [] } = await fetch(
                  {
                    remark: value.remark,
                    serialNo: value.no,
                  },
                  'invalidCheckPage'
                );
                if (invalidCheckList.length === 0) {
                  elseFun();
                } else {
                  this.dialogCancelBeforeData = {
                    data: { ...value, invalidCheckList },
                    show: true,
                    title: '提示',
                  };
                }
              } catch (error) {
                console.log(error);
              }
            }
            break;
          case 'cancelBatch':
            if (checkedAll) {
              this.$message.warning('批量作废不能全选所有分页，请清空所有后重新选择数据');
              return;
            } else if (selectArr.length === 0) {
              this.$message.warning('请选择需要操作的数据');
              return;
            }
            const { invalidCheckList = [] } = await fetch(
              selectArr.map((item) => ({
                remark: item.remark,
                serialNo: item.no,
              })),
              'invalidCheckPageBatch'
            );
            if (invalidCheckList.length === 0) {
              this.dialogCancelBatchData = {
                data: selectArr,
                show: true,
                title: '批量作废',
              };
            } else {
              this.dialogCancelBeforeData = {
                data: { invalidCheckList },
                show: true,
                title: '提示',
                tip: '请先处理以下单据后再批量作废所选收款。',
              };
            }
            break;
          case 'cancelRed':
            this.dialogCancelRedData = {
              data: value,
              show: true,
              title: '取消红冲',
            };
            break;
          case 'examineBatch':
            if (!chargeTime) {
              this.$message.warning('请先选择收款时间');
              return;
            }
            if (!checkedAll && selectArr.length === 0) {
              this.$message.warning('请选择需要操作的数据');
              return;
            }
            if (checkedAll && checkStatus !== 'NOAPPROVE') {
              this.$message.warning('请先选择审核状态为待审核');
              return;
            }
            // 判读选中的数据是否都是待审核状态
            // if (this.dialogSelectData.some((item) => item.checkStatus !== 'NOAPPROVE')) {
            //   this.$message.warning('只可以审核未审核的数据');
            //   return;
            // }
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
          case 'reExamine':
            this.dialogCheckData = {
              data: [value],
              show: true,
              title: '反审',
              type: 'reExamine',
              width: '300px',
            };
            break;
          case 'reExamineBatch':
            if (!chargeTime) {
              this.$message.warning('请先选择收款时间');
              return;
            }
            if (!checkedAll && selectArr.length === 0) {
              this.$message.warning('请选择需要操作的数据');
              return;
            }
            if (checkedAll && checkStatus !== 'APPROVED') {
              this.$message.warning('请先选择审核状态为审核通过');
              return;
            }
            // 判读选中的数据是否都是已审核状态
            // if (this.dialogSelectData.some((item) => item.checkStatus !== 'APPROVED')) {
            //   this.$message.warning('只可以反审已审核的数据');
            //   return;
            // }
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
          case 'invoicing':
            this.dialogInvoicingData = {
              show: true,
              data: value,
            };
            break;
          case 'voucher':
            this.dialogVoucher = {
              show: true,
              data: value,
            };
            break;
          case 'downLoad':
            const params = this.$store.state.common.keywords;
            await this.exportFile({ ...params });
            break;
          case 'remark':
            this.dialogMarkData = {
              show: true,
              data: value,
              title: '备注',
              width: '400px',
            };
            break;
          case 'search':
            this.$refs.table.pageChange();
            break;
          case 'preview':
            this.previewData = {
              show: true,
              data: {
                serialNo: value?.no,
              },
            };
            break;
          case 'invalidReceipt':
            await this.$confirm(`请确认是否作废收据？`, '提示', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              customClass: 'danger-msg',
              center: true,
            });
            await fetch({ no: value.receiptNo }, 'invalidReceipt');
            this.$message.success('作废成功');
            this.$refs.table?.tPageChange?.();
            break;
          case 'createReceipt':
            await this.$confirm(`请确认是否开立收据？`, '提示', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              customClass: 'danger-msg',
              center: true,
            });
            await fetch({ no: value.no }, 'createReceipt');
            this.$message.success('开立成功');
            this.$refs.table?.tPageChange?.();
            break;
          case 'receiptRemark':
            this.dialogReceiptRemarkData = {
              show: true,
              data: value,
            };
            break;
          case 'reconciliationExport':
            const { businessTypeList } = this.$refs.search.formData.data;
            this.dialogReconciliationExportData = {
              show: true,
              data: {
                chargeBusinessTypeList: (businessTypeList?.length > 0 ? businessTypeList : ['NORMAL', 'ODD']).reduce(
                  (res, item) => {
                    return res.concat(
                      {
                        NORMAL: ['NORMAL', 'MULTI'],
                        ODD: ['ODD'],
                      }[item]
                    );
                  },
                  []
                ),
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
