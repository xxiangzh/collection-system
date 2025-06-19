<template>
  <div>
    <el-dialog
      destroy-on-close
      @close="handleClick('cancel')"
      :title="dialogTitle"
      lock-scroll
      class="normal-dialog"
      :visible="dialogVisible"
      width="95%"
      top="30px"
    >
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="formData.data"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        :btnList="formData.btnList"
        label-width="90px"
        class="form-col-4"
      >
        <template slot="form-receiptRemarkLog">
          <!-- <el-button type="text" @click="handleClick('receiptRemarkLog')">修改日志</el-button> -->
        </template>
        <template slot="form-remarkLog">
          <!-- <el-button type="text" @click="handleClick('remarkLog')">修改日志</el-button> -->
        </template>
      </elm-form>
      <el-tabs v-model="activeTab" type="card" class="tabs-card mb-15 mt-15">
        <el-tab-pane label="收费项收款" name="detail"></el-tab-pane>
        <el-tab-pane label="月收款明细" name="detailByMonth"></el-tab-pane>
      </el-tabs>
      <div class="mt-15" v-if="activeTab === 'detail'">
        <el-button @click="handleAmountAll('all')">
          <el-radio v-model="radioType" label="all">全缴</el-radio>
        </el-button>
        <el-button @click="handleAmountAll('balance')">
          <el-radio v-model="radioType" label="balance">基本费全缴</el-radio>
        </el-button>
      </div>
      <VxeTableTemplate
        v-if="activeTab === 'detail'"
        ref="table"
        class="mt-15"
        :table-data="billDetails"
        :tableColumns="tableColumns"
        :is-loading="tableLoading"
        :pad="15"
        :maxHeight="580"
        :isShowPager="false"
        :showFooter="sumUpFields.length > 0 && billDetails.length > 0"
        :sumUpFields="sumUpFields"
        row-key="id"
      />
      <DetailByMonth
        ref="monthTable"
        v-if="activeTab === 'detailByMonth'"
        :data="billDetailsByMonth"
        @payAmount="formData.data.payAmount = $event"
      />
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleClick('confirm')" :disabled="!(formData.data.payAmount > 0)">确认</el-button>
        <el-button @click="handleClick('cancel')">取消</el-button>
      </span>
    </el-dialog>
    <no-edit-table v-if="dialogLogData.show" v-model="dialogLogData.show" :dialogData="dialogLogData"></no-edit-table>
    <el-dialog
      v-if="dialogDetailData.show"
      :title="dialogDetailData.title"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogDetailData.show"
      width="90%"
    >
      <elm-table
        border
        :columns="dialogDetailData.columns"
        :data="dialogDetailData.tableData"
        :showPagination="false"
        :highlight-current-row="false"
      />
    </el-dialog>
    <DialogPayNew
      :dialogData="dialogPayData"
      v-if="dialogPayData.show"
      v-model="dialogPayData.show"
      @payAfter="handleClick('payAfter')"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { formatTime } from '@/utils/util';
  import Api from './service/api';
  import { FIELD_LIST } from './constant/fields.jsx';
  import columnsObj from './constant/columns.jsx';
  import DialogPayNew from './component/DialogPayNew.vue';
  import DetailByMonth from './component/DetailByMonth.vue';

  export default {
    components: { DialogPayNew, DetailByMonth },
    props: {
      updateRow: {
        type: Object,
        default: () => ({}),
      },
    },
    data() {
      return {
        dialogVisible: true,
        billDetails: [],
        billDetailsByMonth: [],
        formData: {
          ref: null,
          data: {
            receivableAmount: '',
            payAmount: '',
          },
          rules: {},
          btnList: [],
          fieldList: FIELD_LIST,
        },
        listTypeInfo: {},
        tableColumns: columnsObj.TABLE_COLUMNS,
        tableLoading: false,
        dialogLogData: {
          show: false,
          title: '',
          data: {},
        },
        dialogDetailData: {
          show: false,
          title: '',
          columns: columnsObj.DETAIL_COLUMNS,
          tableData: [],
        },
        radioType: '',
        dialogPayData: {
          show: false,
        },
        activeTab: 'detail',
      };
    },
    computed: {
      ...mapState('user', ['userData']),
      dialogTitle() {
        return `收款-${this.updateRow.projectName}${this.updateRow.chargeObjectName} | ${
          this.updateRow.customerName || this.updateRow.contractName
        }`;
      },
      sumUpFields() {
        return this.tableColumns.map((item) => item.field).filter((field) => field !== 'operation');
      },
    },
    watch: {
      activeTab() {
        this.$nextTick(() => {
          const tableDataField = this.activeTab === 'detail' ? 'billDetails' : 'billDetailsByMonth';
          this[tableDataField] = this[tableDataField].map((item) => ({
            ...item,
            balanceAmount: '',
            penalAmount: '',
            advanceAmount: '',
          }));
        });
      },
      billDetails: {
        handler() {
          let payAmount = this.Big(0);
          this.billDetails.forEach((item) => {
            payAmount = payAmount.plus(item.balanceAmount || 0).plus(item.penalAmount || 0);
            const advanceAmount = this.Big(item.balanceAmount || 0).minus(item.balanceAll);
            item.advanceAmount = advanceAmount.gte(0) ? advanceAmount.toFixed(2) : '0.00';
            if (
              this.radioType === 'all' &&
              (item.balanceAmount === '' ||
                item.balanceAmount * 1 !== item.balanceAll * 1 ||
                item.penalAmount === '' ||
                item.penalAmount * 1 !== item.penalAll * 1)
            ) {
              this.radioType = '';
            }
            if (
              this.radioType === 'balance' &&
              (item.balanceAmount === '' || item.balanceAmount * 1 !== item.balanceAll * 1 || item.penalAmount !== '')
            ) {
              this.radioType = '';
            }
          });
          this.formData.data.payAmount = payAmount.toFixed(2);
          this.$refs.table?.$refs.xTable?.updateFooter();
        },
        deep: true,
      },
    },
    async created() {
      columnsObj.sendThis(this);

      const { data } = await Api.baseApi(
        {
          ...this.updateRow,
          nonCodeFlag: true,
          showSettled: true,
          masterOwnerId: undefined, // 1001374 不要传 masterOwnerId
        },
        'billnew'
      );
      const { billDetails, billDetailsByMonth, ...rest } = data;
      this.billDetails = billDetails.map((item) => ({
        ...item,
        balanceAmount: '',
        penalAmount: '',
        advanceAmount: '',
      }));
      this.billDetailsByMonth = billDetailsByMonth;
      this.formData.data = {
        ...this.formData.data,
        receivableAmount: this.Big(rest.totalBalance).plus(rest.totalPenal).toFixed(2),
        createBy: this.userData?.userName,
        createTime: formatTime(new Date()),
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      handleAmountAll(type) {
        this.radioType = type;
        this.billDetails.forEach((item) => {
          if (type === 'all') {
            item.balanceAmount = item.balanceAll;
            item.penalAmount = item.penalAll;
          } else if (type === 'balance') {
            item.balanceAmount = item.balanceAll;
            item.penalAmount = '';
          }
        });
      },
      // 处理表单点击事件
      async handleClick(evName, row) {
        switch (evName) {
          case 'receiptRemarkLog':
          case 'remarkLog':
            this.dialogLogData = {
              show: true,
              title: evName === 'receiptRemarkLog' ? '收据摘要-修改日志' : '收款备注-修改日志',
              params: {},
              columns: columnsObj.LOG_COLUMNS,
              showPagination: false,
              typeName: '',
              width: '962px',
            };
            break;
          case 'detail':
            this.dialogDetailData = {
              ...this.dialogDetailData,
              show: true,
              title: this.dialogTitle.replace('收款', '明细'),
              tableData: this.billDetailsByMonth.filter((item) => item.productId === row.productId),
            };
            break;
          case 'confirm':
            this.dialogPayData = {
              show: true,
              type: this.activeTab,
              data: {
                ...this.updateRow,
                ...this.formData.data,
                billDetails: this.billDetails,
                billDetailsByMonth: this.$refs.monthTable?.getTableData(),
              },
            };
            break;
          case 'cancel':
            this.$emit('input', false);
            break;
          case 'payAfter':
            setTimeout(() => {
              this.getTableData();
            }, 1000);
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style scoped lang="scss">
  .elm-form {
    border-bottom: 1px solid #ddd;
  }
  .elm-form ::v-deep {
    .form-col-span-3 {
      grid-column-start: span 3;
    }
    .form-col-span-4 {
      grid-column-start: span 4;
    }
    .log-btn-item .el-form-item__content {
      margin-left: 15px !important;
    }
  }
</style>
