<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <dialog-preview v-if="previewData.show" v-model="previewData.show" :dialogData="previewData"></dialog-preview>
    <no-edit-table v-if="dialogData.show" v-model="dialogData.show" :dialogData="dialogData"></no-edit-table>
  </div>
</template>

<script>
  import { mapActions, mapState } from 'vuex';
  import pageTable from './component/Table.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogPreview from './component/DialogPreview.vue';
  import pageOperation from './component/Operation.vue';
  import { COLUMNS_DETAIL } from './constant/columns';
  import { formatTime } from '@/utils/util.js';

  export default {
    name: 'paymentNotice',
    components: {
      pageTable,
      SearchForm,
      DialogPreview,
      pageOperation,
    },
    data() {
      return {
        dialogData: {
          show: false,
        },
        previewData: {
          show: false,
        },
        dialogSelectData: {},
        uData: null,
      };
    },
    computed: {
      ...mapState({
        total: (state) => state.table.total,
      }),
    },
    methods: {
      ...mapActions('isEnable', ['enableData']),
      /**
       * @print 打印
       * @batchPrint 批量打印
       * @preview 预览
       * @detail 详情
       */
      handleTable(action, row) {
        switch (action) {
          case 'print':
            const url = this.$router.resolve({
              name: 'template',
              query: {
                no: row?.paymentNoticeNo,
                type: 'PAYMENT_NOTICE',
                // title: '收费通知单打印',
                title: `收费通知单${`+${row?.projectName}` || ''}${`+${row?.customerName}` || ''}${
                  `+${row?.paymentNoticeNo}` || ''
                }${`+${formatTime(row.orderDate, '{y}-{m}-{d}')}` || ''}`,
                autoPrint: true,
              },
            });
            window.open(url.href, '_blank');
            break;
          case 'batchPrint':
            if (!this.dialogSelectData?.selectData?.length) {
              this.$message.warning('请勾选需要打印的通知单');
              return;
            }
            const params = {
              fullPrintFlag: this.dialogSelectData.isAll,
              noList: this.dialogSelectData.isAll
                ? undefined
                : this.dialogSelectData.selectData.map((item) => {
                    return {
                      no: item.paymentNoticeNo,
                    };
                  }),
              ...this.dialogSelectData.params,
            };
            const urls = this.$router.resolve({
              name: 'template',
              query: {
                params: JSON.stringify(params),
                type: 'PAYMENT_NOTICE',
                title: '收费通知单',
                autoPrint: true,
                batchPrint: true,
                api: 'receiptBatchPreview',
              },
            });
            if (this.dialogSelectData.selectData.length > 1) {
              const printNum = this.dialogSelectData.isAll ? this.total : this.dialogSelectData.selectData.length;
              const text = `批量打印${printNum || 'x'}份${printNum >= 100 ? '，可能等待时间较长' : ''}`;
              this.$confirm(text, '确认', {
                customClass: 'danger-msg',
                center: true,
              })
                .then(async () => {
                  window.open(urls.href, '_blank');
                })
                .catch(() => {});
            } else {
              window.open(urls.href, '_blank');
            }
            break;
          case 'checked':
            this.dialogSelectData = row;
            break;
          case 'preview':
            this.previewData = {
              show: true,
              data: {
                no: row?.paymentNoticeNo,
                type: 'PAYMENT_NOTICE',
              },
            };
            break;
          case 'detail':
            this.dialogData = {
              show: true,
              params: {
                no: row?.paymentNoticeNo,
              },
              columns: COLUMNS_DETAIL,
              showPagination: false,
              typeName: 'receivable-payment-notice',
              width: '1100px',
              title: '收费明细',
            };
            break;
          default:
            break;
        }
      },
    },
  };
</script>
