/* eslint-disable prefer-destructuring */
<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog dialogReceivableDetail"
    :visible.sync="dialogVisible"
    width="1300px"
    top="30px"
  >
    <div>
      <div class="project mb-15 flex-between">
        <div>{{ form.projectName }}-{{ form.chargeObjectName }}</div>
        <el-button @click="handleBatchMinus" :disabled="liquidatedTotal <= 0">批量减免违约金</el-button>
      </div>
      <div class="sub-descript">
        <svg-icon name="warning"></svg-icon>
        欠费明细{{ total }}条，欠费金额{{ form.totalPayableAmount }}元
      </div>
      <el-row class="dialogReceivableDetail-table">
        <el-col :span="12">
          <elm-table
            :columns="columns"
            :data="tableData"
            highlight-current-row
            :showPagination="false"
            @current-change="handleCurrentChange"
            height="550"
            row-key="receivableMonth"
            class="dialogReceivableDetail-table-l"
            ref="singleTable"
            v-loading="loading"
            @selection-change="handleSelectionChange"
          />
        </el-col>
        <el-col :span="12">
          <elm-table
            :columns="columnsDetail"
            :data="tableDetailData"
            :highlight-current-row="false"
            :showPagination="false"
            max-height="500"
            class="dialogReceivableDetail-table-r"
            v-loading="loadingDetail"
            row-key="productId"
          />
        </el-col>
      </el-row>
      <div class="dialogReceivableDetail-foot">
        <div>
          <div
            >缴费总额：<div class="amount mt-10">
              <span>{{ amountTotal }}</span
              >元</div
            ></div
          >
        </div>
        <div>
          <el-button type="primary" @click="handlePay('scan')" :disabled="amountTotal <= 0">扫码支付</el-button>
          <el-button type="primary" @click="handlePay('cash')" :disabled="amountTotal <= 0">现金支付</el-button>
        </div>
      </div>
    </div>
    <!-- 支付弹窗 -->
    <pay v-if="dialogPayShow" v-model="dialogPayShow" :update-row="uData" @pay="handleCashPay"></pay>
    <!-- 调整 -->
    <adjust-amount
      v-if="dialogAdjustAmountShow"
      v-model="dialogAdjustAmountShow"
      :update-row="uData"
      @afresh="handleAfresh"
    ></adjust-amount>
    <!-- 批量减免 -->
    <el-dialog
      title="批量减免违约金"
      @close="() => (dialogLiquidatedVisible = false)"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogLiquidatedVisible"
      width="450px"
      append-to-body
    >
      <div class="dialog-liquidated">
        <div class="dialog-liquidated-tip"><svg-icon name="warning"></svg-icon><span>确定批量减免违约金吗？</span></div>
        <div class="dialog-liquidated-des"
          >减免金额<span>{{ liquidatedTotal }}</span
          >元</div
        >
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleBatchMinus('save')">确定</el-button>
        <el-button @click="() => (dialogLiquidatedVisible = false)">取消</el-button>
      </span>
    </el-dialog>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import Big from 'big.js';
  import { useProject } from '@/hooks/event/useProject';
  import { ownerMobileUrl } from '@/configs/baseUrl';
  import { cashPay, setPay } from '@/api/common';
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
        dialogLiquidatedVisible: false,
        dialogVisible: true,
        dialogPayShow: false,
        dialogAdjustAmountShow: false,
        uData: {},
        columns: [
          {
            type: 'selection',
            width: 50,
            reserveSelection: true,
          },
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
            label: '已收金额',
            prop: 'totalPaidAmount',
            showOverflowTooltip: true,
          },
          {
            label: '欠款',
            prop: 'totalPendingAmount',
            showOverflowTooltip: true,
            render: (h, { row }) => {
              return <span class={row.totalPendingAmount ? 'waring-color' : ''}>{row.totalPendingAmount}</span>;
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
            prop: 'productPayableAmount',
            showOverflowTooltip: true,
          },
          {
            label: '违约金',
            prop: 'penalPayableAmount',
            showOverflowTooltip: true,
          },
          {
            label: '已收金额',
            prop: 'paidAmount',
            showOverflowTooltip: true,
          },
          {
            label: '欠费金额',
            prop: 'pendingAmount',
            showOverflowTooltip: true,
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
                    disabled={!row.productPendingAmount}
                    on-click={() => this.handleClick('adjust', row)}
                  >
                    调整
                  </el-button>
                  <el-button
                    type="text"
                    size="medium"
                    disabled={!row.penalPendingAmount}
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
        // 总金额
        amountTotal: 0,
        // 违约金总金额
        liquidatedTotal: 0,
        // 选中数据
        activeRow: {},
        dialogTitle: '欠费明细',
        // 支付参数
        accountPayRequestParam: null,
        multipleTable: [],
      };
    },
    computed: {
      ...mapState('user', ['userData']),
      total() {
        return this.tableData.length;
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
        projectName: useProject().projectName,
        projectId: useProject().projectId,
      };

      this.getTableList('init');
    },
    methods: {
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      ...mapActions('selects', ['getSelectData']),
      // 调整后进行更新
      handleAfresh() {
        this.getTableList();
      },
      async getTableList(init) {
        this.loading = true;
        const { billDetails, accountPayRequestParam } = await getReceivableMonthTotal({
          chargeObjectId: this.form.chargeObjectId,
          chargeObjectType: this.form.chargeObjectType,
          projectId: this.form.projectId,
          queryTypeEnum: this.queryTypeEnum,
        });
        this.tableData = billDetails;
        this.accountPayRequestParam = accountPayRequestParam;

        if (this.tableData.length) {
          if (init) {
            // eslint-disable-next-line prefer-destructuring
            this.activeRow = this.tableData[0];
          }
          // 设置单选
          this.setCurrent(this.activeRow);
          // 获取第一个详情table数据
          this.handleCurrentChange(this.activeRow);
        }
        this.loading = false;
      },

      // 单选选择
      async handleCurrentChange(row) {
        // to do...val调了一次为null的情况
        if (!row) return false;
        this.activeRow = row;
        this.tableDetailData = row.billItems;
      },

      // 设置行状态
      setCurrent(row) {
        this.$refs.singleTable.setCurrentRow(row);
      },

      // 多选计算总额
      handleSelectionChange(rows) {
        this.multipleTable = rows;
        this.amountTotal = rows.reduce((pre, cur) => {
          return pre.plus(cur.totalPendingAmount || 0);
        }, Big(0));
        this.liquidatedTotal = rows.reduce((pre, cur) => {
          return pre.plus(cur.totalPenalPendingAmount || 0);
        }, Big(0));
      },
      // 支付
      async handlePay(evName) {
        // 支付金额
        this.form.amount = this.amountTotal;
        // 操作人
        if (this.accountPayRequestParam) {
          this.accountPayRequestParam.payRequestParam.payeeUser = this.userData.nickName;
        }

        if (evName === 'scan') {
          // 支付流水号
          this.form.serialNo = this.accountPayRequestParam?.payRequestParam?.serialNo;
          // 支付二维码
          this.form.qrcode = `${ownerMobileUrl()}#/billDetail?paySerialNo=${this.form.serialNo}&projectId=${this.form.projectId}`;
          // 存储支付参数-移动端使用
          await setPay({
            paySerialNo: this.form.serialNo, // 支付流水号
            payingContext: {
              // 用于显示在支付页
              curProjectInfo: {
                projectName: this.form.projectName, // 项目名称
                projectId: this.form.projectId, // 项目ID
                chargeObjectName: this.form.chargeObjectName, // 楼栋房屋
                customerName: this.form.customerName, // 客户名称
              },
              requestParam: {
                isPayPenal: true, // 是否勾选总违约金
                amount: this.form.amount, // 支付金额
                accountPayRequestParam: this.accountPayRequestParam, // 支付参数，由后台返回
                list: this.multipleTable, // 选中的账单
              },
              chargeType: '物业缴费', // 页面title
            },
          });
          this.uData = { ...this.form, isCashPay: false };
          this.dialogPayShow = true;
        } else {
          this.uData = { ...this.form, isCashPay: true };
          this.dialogPayShow = true;
        }
      },
      // 现金支付
      async handleCashPay() {
        await cashPay({
          chargeObjectId: this.form.chargeObjectId,
          chargeObjectType: this.form.chargeObjectType,
          customerId: this.form.customerId,
          customerType: this.form.customerType,
          isCashPay: true,
          isPayPenal: true,
          projectId: this.form.projectId,
          receivableMonths: this.multipleTable.map((i) => `${i.receivableMonth}-01 08:00:00`),
        });
        this.$message.success('支付成功');
        this.dialogPayShow = false;
        this.getTableList();
      },
      // 处理表单点击事件
      handleClick(evName, row) {
        switch (evName) {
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
      // 批量减免违约金
      handleBatchMinus(key) {
        if (key === 'save') {
          console.log(222);
          this.getTableList();
        } else {
          this.dialogLiquidatedVisible = true;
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
  .dialog-liquidated {
    &-tip {
      font-size: 15px;
      font-weight: bolder;
      color: #1b355a;
      span {
        margin-left: 5px;
      }
    }
    &-des {
      background: #f3f6fb;
      border-radius: 2px;
      padding: 25px 15px;
      margin-top: 20px;
      color: #1b355a;
      span {
        color: #2d73da;
        margin: 0 5px;
      }
    }
  }
</style>
