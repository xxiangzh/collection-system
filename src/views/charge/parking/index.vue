<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleEvent" />
      <page-table @action="handleEvent" />
    </div>
    <no-edit-table v-if="dialogLogData.show" v-model="dialogLogData.show" :dialogData="dialogLogData"></no-edit-table>
    <dialog-check v-if="dialogCheckData.show" v-model="dialogCheckData.show" :dialogData="dialogCheckData" />
    <dialog-record v-if="dialogRecordData.show" v-model="dialogRecordData.show" />
    <dialog-month-pay v-if="dialogMonthData.show" v-model="dialogMonthData.show" />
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
  import { setRed } from '@/api/common';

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
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      /**
       * @red 红冲
       * @log 日志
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
          case 'red':
            this.$confirm('确定将该数据红冲处理？', '红冲确认', {
              customClass: 'danger-msg',
              center: true,
              beforeClose: async (act, instance, done) => {
                if (act === 'confirm') {
                  instance.confirmButtonLoading = true;
                  try {
                    this.$set(value, 'disabledRed', true);
                    await setRed({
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
            break;
          case 'examineBatch':
            if (this.dialogCheckData.data?.length === 0) {
              this.$message.warning('请选择需要操作的数据');
              return;
            }
            // 判读选中的数据是否都是待审核状态
            if (this.dialogCheckData.data.some((item) => item.checkStatus !== 'NOAPPROVE')) {
              this.$message.warning('只可以审核未审核的数据');
              return;
            }
            this.dialogCheckData = {
              data: this.dialogCheckData.data,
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
            this.dialogCheckData.data = value;
            break;
          case 'reExamineBatch':
            if (this.dialogCheckData.data?.length === 0) {
              this.$message.warning('请选择需要操作的数据');
              return;
            }
            // 判读选中的数据是否都是审核通过状态
            if (this.dialogCheckData.data.some((item) => item.checkStatus !== 'APPROVED')) {
              this.$message.warning('只能反审审核通过的数据');
              return;
            }
            this.dialogCheckData = {
              data: this.dialogCheckData.data,
              show: true,
              title: '反审',
              width: '300px',
              formItemLabel: '反核条数',
              type: 'reExamine',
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
          default:
            break;
        }
      },
    },
  };
</script>
