<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleEvent" />
      <page-table @action="handleEvent" />
    </div>
    <no-edit-table v-if="dialogLogData.show" v-model="dialogLogData.show" :dialogData="dialogLogData"></no-edit-table>
    <dialog-check v-if="dialogCheckData.show" v-model="dialogCheckData.show" :dialogData="dialogCheckData" />
    <!-- <dialog-detail v-if="detailVisible" v-model="detailVisible"></dialog-detail> -->
    <dialog-Invoicing
      v-if="dialogInvoicingData.show"
      v-model="dialogInvoicingData.show"
      :dialogData="dialogInvoicingData.data"
    ></dialog-Invoicing>
    <dialog-voucher v-if="dialogVoucher.show" v-model="dialogVoucher.show" :updateRow="dialogVoucher.data"></dialog-voucher>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import NoEditTable from '@/components/NoEditTable/index.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogInvoicing from './component/DialogInvoicing.vue';
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  // import DialogDetail from './component/DialogDetail.vue';
  import DialogCheck from './component/DialogCheck.vue';
  import DialogVoucher from './component/DialogVoucher.vue';
  import { COLUMNS_DETAIL } from './constant/columns';
  import { handleRed } from './service/interactors';

  export default {
    name: 'chargeDetail',
    components: {
      SearchForm,
      pageOperation,
      pageTable,
      // DialogDetail,
      NoEditTable,
      DialogCheck,
      DialogInvoicing,
      DialogVoucher,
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
        dialogSelectData: [],
        dialogInvoicingData: {
          show: false,
          data: {},
        },
        dialogVoucher: {
          show: false,
          data: {},
        },
        detailVisible: false,
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      /**
       * @red 红冲
       * @log 日志
       * @detail 详情
       * @invoicing 开收据
       */
      async handleEvent(type, value) {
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
            this.dialogLogData = {
              show: true,
              title: '收费项明细',
              params: {
                serialNo: value.no,
              },
              columns: COLUMNS_DETAIL,
              showPagination: false,
              typeName: 'charge-detail',
              type,
            };
            break;
          case 'red':
            this.$confirm('确定将该数据红冲处理？', '红冲确认', {
              customClass: 'danger-msg',
              center: true,
              beforeClose: async (act, instance, done) => {
                if (act === 'confirm') {
                  instance.confirmButtonLoading = true;
                  try {
                    this.$set(value, 'disabledRed', true);
                    await handleRed({
                      serialNo: value.no,
                      type: 'REDHEDGE',
                    });
                    this.getTableData();
                  } finally {
                    this.$set(value, 'disabledRed', undefined);
                    instance.confirmButtonLoading = false;
                  }
                  done();
                  instance.confirmButtonLoading = false;
                } else {
                  done();
                  instance.confirmButtonLoading = false;
                }
              },
            });
            // .then(async () => {
            //   this.$set(value, 'disabledRed', true);
            //   await handleRed({
            //     serialNo: value.no,
            //     type: 'REDHEDGE',
            //   });
            //   this.getTableData();
            // })
            // .finally(() => {
            //   this.$set(value, 'disabledRed', undefined);
            // });
            break;
          // case 'blue':
          //   this.$confirm('确定将该数据蓝冲处理？', '蓝冲确认', {
          //     customClass: 'danger-msg',
          //     center: true,
          //   })
          //     .then(async () => {
          //       this.$set(value, 'disabledBlue', true);
          //       await handleRed({
          //         serialNo: value.no,
          //         type: 'BLUEHEDGE',
          //       });
          //       this.getTableData();
          //     })
          //     .finally(() => {
          //       this.$set(value, 'disabledBlue', undefined);
          //     });
          //   break;
          case 'examineBatch':
            if (this.dialogSelectData?.length === 0) {
              this.$message.warning('请选择需要操作的数据');
              return;
            }
            // 判读选中的数据是否都是待审核状态
            if (this.dialogSelectData.some((item) => item.checkStatus !== 'NOAPPROVE')) {
              this.$message.warning('只可以审核未审核的数据');
              return;
            }
            this.dialogCheckData = {
              data: this.dialogSelectData,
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
          case 'checked':
            this.dialogSelectData = value;
            break;
          case 'reExamine':
            // if (this.dialogCheckData.data?.length === 0) {
            //   this.$message.warning('请选择需要操作的数据');
            //   return;
            // }
            // // 判读选中的数据是否都是审核通过状态
            // if (this.dialogCheckData.data.some((item) => item.checkStatus !== 'APPROVED')) {
            //   this.$message.warning('只能反审审核通过的数据');
            //   return;
            // }
            this.dialogCheckData = {
              data: [value],
              show: true,
              title: '反审',
              width: '300px',
              // formItemLabel: '反核条数',
              type: 'reExamine',
            };
            break;
          case 'invoicing':
            this.dialogInvoicingData = {
              show: true,
              data: value,
            };
            // const url = this.$router.resolve({
            //   name: 'template',
            //   query: {
            //     autoPrint: false,
            //     no: value.no,
            //     type: 'RECEIPT',
            //     title: `电子收据${`+${value?.projectName}` || ''}${`${value?.customerName}` || ''}${`+${value?.no}` || ''}${
            //       `+${value?.createTime}` || ''
            //     }`,
            //   },
            // });
            // window.open(url.href, '_blank');
            break;
          case 'voucher':
            this.dialogVoucher = {
              show: true,
              data: value,
            };
            break;
          default:
            break;
        }
      },
    },
  };
</script>
