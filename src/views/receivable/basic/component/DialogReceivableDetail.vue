/* eslint-disable prefer-destructuring */
<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog dialogReceivableDetail"
    :visible.sync="dialogVisible"
    width="1230px"
    top="30px"
  >
    <div>
      <div class="project mb-25">{{ form.projectName }}-{{ form.chargeObjectFullName }}</div>
      <div class="sub-descript">
        <svg-icon name="warning"></svg-icon>
        应收明细 <span>{{ 1 }}</span> 条， 应收金额<span> {{ 100 }}</span>
        元
      </div>
      <el-row class="dialogReceivableDetail-table">
        <el-col :span="11">
          <elm-table
            :columns="columns"
            :data="tableData"
            highlight-current-row
            :showPagination="false"
            @current-change="handleCurrentChange"
            height="550"
            key="receivableMonth"
            class="dialogReceivableDetail-table-l"
            ref="singleTable"
            v-loading="loading"
            @selection-change="handleSelectionChange"
          />
        </el-col>
        <el-col :span="13">
          <elm-table
            :columns="columnsDetail"
            :data="tableDetailData"
            :highlight-current-row="false"
            :showPagination="false"
            max-height="500"
            class="dialogReceivableDetail-table-r"
            v-loading="loadingDetail"
            key="id"
          />
        </el-col>
      </el-row>
      <div class="dialogReceivableDetail-foot" v-if="form.type === 'uncollected'">
        <div>
          <div class="amount mb-10"
            >缴费总额：<span>{{ amountTotal }}</span
            >元</div
          >
          <div class="liquidated">违约金：{{ liquidatedTotal }} 元</div>
        </div>
        <div>
          <el-button type="primary" @click="handleClick('scan')">扫码支付</el-button>
          <el-button type="primary" @click="handleClick('cash')">现金支付</el-button>
        </div>
      </div>
    </div>
    <pay v-if="dialogPayShow" v-model="dialogPayShow" :update-row="uData"></pay>
    <adjust-amount
      v-if="dialogAdjustAmountShow"
      v-model="dialogAdjustAmountShow"
      :update-row="uData"
      @afresh="handleAfresh"
    ></adjust-amount>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import Big from 'big.js';
  import ElmBadge from '@/components/Elm-badge/index.vue';
  import { useProject } from '@/hooks/event/useProject';
  import AdjustAmount from './AdjustAmount.vue';
  import Pay from './Pay.vue';
  import { getReceivableMonthTotal } from '../service/interactors';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    components: {
      Pay,
      AdjustAmount,
    },
    data() {
      return {
        dialogVisible: true,
        dialogPayShow: false,
        dialogAdjustAmountShow: false,
        uData: {},
        columns: [
          {
            label: '应收月份',
            prop: 'receivableMonth',
            minWidth: '90',
            showOverflowTooltip: true,
          },
          {
            label: '基本费',
            prop: 'totalProductPayableAmount',
            showOverflowTooltip: true,
          },
          {
            label: '违约金',
            prop: 'totalPenalPayableAmount',
            showOverflowTooltip: true,
          },
          {
            label: '应收小计',
            prop: 'receivableTotalAmount',
            showOverflowTooltip: true,
          },
          {
            label: '已收金额',
            prop: 'receivedTotalAmount',
            showOverflowTooltip: true,
          },
          {
            label: '欠款',
            prop: 'totalOwingAmount',
            showOverflowTooltip: true,
            render: (h, { row }) => {
              return <span class={row.totalOwingAmount ? 'waring-color' : ''}>{row.totalOwingAmount}</span>;
            },
          },
        ],
        columnsDetail: [
          {
            label: '收费项',
            prop: 'productName',
            showOverflowTooltip: true,
            minWidth: '120',
          },
          {
            label: '基本费',
            prop: 'baseAmount',
            showOverflowTooltip: true,
          },
          {
            label: '违约金',
            prop: 'penaltyAmount',
            showOverflowTooltip: true,
          },
          {
            label: '应收小计',
            prop: 'receivableTotalAmount',
            showOverflowTooltip: true,
          },
          {
            label: '状态',
            prop: 'feeStatusStr',
            showOverflowTooltip: true,
            render: (h, { row }) => <ElmBadge status={row.feeStatus === 0 ? 'error' : 'success'} text={row.feeStatusStr} />,
          },
          {
            label: '操作',
            width: 140,
            prop: 'name',
            fixed: 'right',
            render: (h, { row }) => {
              return (
                <div>
                  <el-button
                    type="text"
                    size="medium"
                    disabled={row.feeStatus === 1}
                    on-click={() => this.handleClick('adjust', row)}
                  >
                    调整
                  </el-button>
                  <el-button
                    type="text"
                    size="medium"
                    disabled={row.feeStatus === 1 || !row.penalAmount}
                    on-click={() => this.handleClick('liquidated', row)}
                  >
                    减免违约金
                  </el-button>
                </div>
              );
            },
          },
        ],
        tableData: [],
        tableDetailData: [],
        loading: false,
        loadingDetail: false,
        amountTotal: 0,
        liquidatedTotal: 0,
        activeRow: {},
      };
    },
    computed: {
      dialogTitle() {
        let title = '';
        switch (this.form.type) {
          case 'receivable':
            title = '应收合计';
            break;
          case 'receipts':
            title = '实收合计';
            break;
          case 'uncollected':
            title = '未收合计';
            break;
          default:
            break;
        }
        return title;
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
        projectName: useProject().projectName,
      };
      if (this.form.type === 'uncollected') {
        this.columns.unshift({
          type: 'selection',
          width: 50,
          reserveSelection: true,
        });
      }
      this.getTableList('init');
    },
    methods: {
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      ...mapActions('selects', ['getSelectData']),
      handleAfresh() {
        this.getTableList();
      },
      async getTableList(init) {
        this.loading = true;

        let queryTypeEnum = '';
        switch (this.form.type) {
          case 'receivable':
            queryTypeEnum = 'RECEIVABLE_TOTAL_AMOUNT';
            break;
          case 'receipts':
            queryTypeEnum = 'RECEIVED_TOTAL_AMOUNT';
            break;
          case 'uncollected':
            queryTypeEnum = 'TOTAL_OWING_AMOUNT';
            break;
          default:
            break;
        }

        const { billDetails } = await getReceivableMonthTotal({
          chargeObjectId: this.form.chargeObjectId,
          chargeObjectType: this.form.chargeObjectType,
          projectId: this.form.projectId,
          queryTypeEnum,
        });
        this.tableData = billDetails;
        if (this.tableData.length) {
          // eslint-disable-next-line prefer-destructuring
          if (init) this.activeRow = this.tableData[0];
          // 设置单选
          this.setCurrent(this.activeRow);
          // 计算总金额
          this.handleSelectionChange(this.tableData);
          // 获取第一个详情table数据
          this.handleCurrentChange(this.activeRow);
        }
        this.loading = false;
      },

      // 设置行状态
      setCurrent(row) {
        this.$refs.singleTable.setCurrentRow(row);
      },

      // 单选选择
      async handleCurrentChange(val) {
        // to do...val调了一次为null的情况
        if (!val) return false;
        this.activeRow = val;
        this.tableDetailData = val.receivableDetailsList;
      },

      // 多选计算总额
      handleSelectionChange(rows) {
        this.amountTotal = rows.reduce((pre, cur) => {
          return pre.plus(cur.receivableTotalAmount || 0);
        }, Big(0));
        this.liquidatedTotal = rows.reduce((pre, cur) => {
          return pre.plus(cur.penalAmount || 0);
        }, Big(0));
      },

      // 处理表单点击事件
      handleClick(evName, row) {
        switch (evName) {
          case 'scan':
            this.uData = { isScan: true };
            this.dialogPayShow = true;
            break;
          case 'cash':
            this.uData = { isScan: false };
            this.dialogPayShow = true;
            break;
          case 'adjust':
            this.uData = { ...row, ...this.form, type: 'adjust' };
            this.dialogAdjustAmountShow = true;
            break;
          case 'liquidated':
            this.uData = { ...row, ...this.form, type: 'liquidated' };
            this.dialogAdjustAmountShow = true;
            break;
          case 'cancel':
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss">
  .dialogReceivableDetail {
    &-table {
      background: #f9f9f9;
      border: 1px solid #dddddd;
      &-r {
        padding: 10px;
      }
      &-l {
        .el-table::before {
          height: 0px;
        }
        .el-table--border {
          border: 0px;
        }
      }
    }
    &-foot {
      display: flex;
      justify-content: space-between;
      border: 1px solid #dddddd;
      border-top: 0px solid #dddddd;
      padding: 15px 10px;
    }
  }
</style>
