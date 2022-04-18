/* eslint-disable prefer-destructuring */
<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog dialogReceivableDetail"
    :visible.sync="dialogVisible"
    width="90%"
    top="30px"
  >
    <div>
      <div class="project mb-15 flex-between">
        <div>{{ form.projectName }}-{{ form.chargeObjectName }}</div>
        <el-button @click="handleBatchMinus" v-if="isShowAmount" :disabled="liquidatedTotal <= 0 || amountTotalPending === 0"
          >批量减免违约金</el-button
        >
      </div>
      <div class="sub-descript">
        <svg-icon name="warning"></svg-icon>
        {{ statistics }}
      </div>
      <el-row class="dialogReceivableDetail-table">
        <el-col :span="10">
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
        <el-col :span="14">
          <!-- <elm-table
            :columns="columnsDetail"
            :data="activeRow.detailList"
            :highlight-current-row="false"
            :showPagination="false"
            max-height="500"
            class="dialogReceivableDetail-table-r"
            v-loading="loadingDetail"
            row-key="productId"
          /> -->
          <linkage-table :tableData="activeRow.detailList" @action="handleClick"></linkage-table>
        </el-col>
      </el-row>
      <div class="dialogReceivableDetail-foot" v-if="isShowAmount">
        <div>
          <div>
            <el-radio-group v-model="selectType">
              <el-radio label="all">全部</el-radio>
              <el-radio label="allBasic">全部基本费</el-radio>
              <el-radio label="allPenalty">全部违约金</el-radio>
              <el-radio label="custom">自定义</el-radio>
            </el-radio-group>
          </div>
          <div class="amount mb-10 mt-10">
            <ul class="dialogReceivableDetail-amount">
              <li>缴费总额：{{ amountTotal }}元</li>
              <li v-if="amountTotalPayinging"
                >支付中：<span :style="{ color: '#2D73DA' }">{{ amountTotalPayinging }}</span
                >元</li
              >
              <li v-if="amountTotalPayinging"
                >待支付：<span>{{ amountTotalPending }}</span
                >元</li
              >
            </ul>
          </div>
          <div class="liquidated">违约金：{{ liquidatedTotal }} 元</div>
        </div>
        <div>
          <el-button type="primary" @click="handlePay('scan')" :disabled="amountTotalPending <= 0">扫码支付</el-button>
          <el-button type="primary" @click="handlePay('cash')" :disabled="amountTotalPending <= 0">现金支付</el-button>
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
  import ElmBadge from '@/components/Elm-badge/index.vue';
  import LinkageTable from '@/components/Linkage-table/index.vue';
  import { useProject } from '@/hooks/event/useProject';
  import { ownerMobileUrl } from '@/configs/baseUrl';
  import { cashPay, setPay } from '@/api/common';
  import AdjustAmount from './AdjustAmount.vue';
  import Pay from './Pay.vue';
  import { fetch } from '../service/interactors';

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
      LinkageTable,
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
            label: '应收月份',
            prop: 'receivableMonth',
            fixed: 'left',
            showOverflowTooltip: true,
          },
          {
            label: '应收开始日期',
            prop: 'receivableStartDate',
            showOverflowTooltip: true,
          },
          {
            label: '应收截止日期',
            prop: 'receivableEndDate',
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
            prop: 'totalPayableAmount',
            showOverflowTooltip: true,
          },
          {
            label: '已收金额',
            prop: 'totalPaidAmount',
            showOverflowTooltip: true,
            render: (h, { row }) => {
              return <span class={row.totalPaidAmount ? 'success-color' : ''}>{row.totalPaidAmount}</span>;
            },
          },
          {
            label: '支付中',
            prop: 'totalPayingAmount',
            showOverflowTooltip: true,
          },
          {
            label: '未缴费',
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
            label: '初始基本费',
            prop: 'originalProductAmount',
            showOverflowTooltip: true,
            minWidth: '110',
          },
          {
            label: '基本费',
            prop: 'productPayableAmount',
            showOverflowTooltip: true,
            maxWidth: '100',
          },
          {
            label: '违约金',
            prop: 'penalPayableAmount',
            showOverflowTooltip: true,
            minWidth: '100',
          },
          {
            label: '应收小计',
            prop: 'payableAmount',
            showOverflowTooltip: true,
            minWidth: '100',
          },
          {
            label: '已收金额',
            showOverflowTooltip: true,
            minWidth: '100',
            render: (h, { row }) => <span>{Big(row.productPaidAmount).add(row.penalPaidAmount).toNumber()}</span>,
          },
          {
            label: '未缴费',
            showOverflowTooltip: true,
            minWidth: '100',
            render: (h, { row }) => <span>{Big(row.productPendingAmount).add(row.penalPendingAmount).toNumber()}</span>,
          },
          {
            label: '状态',
            prop: 'feeStatusStr',
            showOverflowTooltip: true,
            fixed: 'right',
            render: (h, { row }) => (
              <ElmBadge status={this.getFeeStatusStr(row, 'status')} text={this.getFeeStatusStr(row, 'text')} />
            ),
          },
          {
            label: '操作',
            width: 135,
            prop: 'name',
            fixed: 'right',
            render: (h, { row }) => {
              return (
                <div>
                  <el-button
                    type="text"
                    size="medium"
                    disabled={row.payingAmount / 1 || !(row.productPendingAmount / 1) ? true : false}
                    on-click={() => this.handleClick('adjust', row)}
                  >
                    调整
                  </el-button>
                  <el-button
                    type="text"
                    size="medium"
                    disabled={row.payingAmount / 1 || !(row.penalPendingAmount / 1) ? true : false}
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
        amountTotal: 0, // 总金额（包括支付中和待支付）
        liquidatedTotal: 0,
        amountTotalPending: 0, // 待支付
        amountTotalPayinging: 0, // 支付中
        activeRow: {},
        dialogTitle: '',
        statistics: '',
        queryTypeEnum: '',
        accountPayRequestParam: null,
        multipleTable: [],
        // selectType: 'all', // 下方选择（全部/全部基本费/全部违约金/自定义）
      };
    },
    computed: {
      ...mapState('user', ['userData']),
      total() {
        return this.tableData.length;
      },
      isShowAmount() {
        return (
          this.form.type === 'uncollected' || this.form.type === 'arrearage-current' || this.form.type === 'arrearage-previous'
        );
      },
      selectType: {
        get() {
          const getType = () => {
            let isAllBasic = true; // 全部基本费
            let isNoBasic = true; // 全部没有基本费
            let isAllPenalty = true; // 全部违约金
            let isNoPenalty = true; // 全部没有违约金
            this.tableData.forEach((row) => {
              row.detailList.forEach((item) => {
                if (Object.prototype.hasOwnProperty.call(item, 'isCheckBasic')) {
                  if (!item.isCheckBasic) {
                    isAllBasic = false;
                  } else {
                    isNoBasic = false;
                  }
                }
                if (Object.prototype.hasOwnProperty.call(item, 'isCheckPenalty')) {
                  if (!item.isCheckPenalty) {
                    isAllPenalty = false;
                  } else {
                    isNoPenalty = false;
                  }
                }
              });
            });
            return [isAllBasic, isNoBasic, isAllPenalty, isNoPenalty];
          };
          const [isAllBasic, isNoBasic, isAllPenalty, isNoPenalty] = getType();
          if (isAllBasic && isAllPenalty) {
            return 'all';
          } else if (isAllBasic && isNoPenalty) {
            return 'allBasic';
          } else if (isAllPenalty && isNoBasic) {
            return 'allPenalty';
          } else {
            return 'custom';
          }
        },
        set(val) {
          switch (val) {
            case 'all':
              this.tableData.forEach((row) => {
                row.detailList.forEach((item) => {
                  if (Object.prototype.hasOwnProperty.call(item, 'isCheckBasic')) {
                    console.log(1);
                    item.isCheckBasic = true;
                  }
                  if (Object.prototype.hasOwnProperty.call(item, 'isCheckPenalty')) {
                    console.log(2);
                    item.isCheckPenalty = true;
                  }
                });
              });
              this.$refs.singleTable.toggleAllSelection();
              break;
            case 'allBasic':
              this.tableData.forEach((row) => {
                row.detailList.forEach((item) => {
                  if (Object.prototype.hasOwnProperty.call(item, 'isCheckBasic')) {
                    console.log(3);
                    item.isCheckBasic = true;
                  }
                  if (Object.prototype.hasOwnProperty.call(item, 'isCheckPenalty')) {
                    console.log(4);
                    item.isCheckPenalty = false;
                  }
                });
              });
              break;
            case 'allPenalty':
              this.tableData.forEach((row) => {
                row.detailList.forEach((item) => {
                  if (Object.prototype.hasOwnProperty.call(item, 'isCheckBasic')) {
                    console.log(5);
                    item.isCheckBasic = false;
                  }
                  if (Object.prototype.hasOwnProperty.call(item, 'isCheckPenalty')) {
                    console.log(6);
                    item.isCheckPenalty = true;
                  }
                });
              });
              break;
            case 'custom':
              // this.tableData.forEach((row) => {
              //   row.detailList.forEach((item) => {
              //     if (Object.prototype.hasOwnProperty.call(item, 'isCheckBasic')) {
              //       console.log(7);
              //       item.isCheckBasic = false;
              //     }
              //     if (Object.prototype.hasOwnProperty.call(item, 'isCheckPenalty')) {
              //       console.log(8);
              //       item.isCheckPenalty = false;
              //     }
              //   });
              // });
              this.$refs.singleTable.clearSelection();
              break;

            default:
              break;
          }
        },
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
        projectName: useProject().projectName,
        projectId: useProject().projectId,
      };

      switch (this.form.type) {
        case 'receivable-total':
          this.dialogTitle = '应收合计';
          this.queryTypeEnum = 'TOTAL_PAYABLE';
          break;
        case 'receipts-total':
          this.dialogTitle = '实收合计';
          this.queryTypeEnum = 'TOTAL_PAID';
          break;
        case 'uncollected':
          this.dialogTitle = '未收合计';
          this.queryTypeEnum = 'TOTAL_PENDING';
          break;
        case 'arrearage-current':
          this.dialogTitle = '本月欠费';
          this.queryTypeEnum = 'CURRENT_MONTH_PENDING';
          break;
        case 'arrearage-previous':
          this.dialogTitle = '往月欠费';
          this.queryTypeEnum = 'PREVIOUS_MONTH_PENDING';
          break;
        default:
          break;
      }

      if (this.form.type === 'receipts-total') {
        this.columnsDetail.pop();
      }

      if (this.isShowAmount) {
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
      getFeeStatusStr(row, key) {
        let status = '';
        let text = '';
        if (Big(row.payingAmount).toNumber()) {
          status = 'success';
          text = '支付中';
        } else if (!Big(row.payingAmount).toNumber() && !Big(row.pendingAmount).toNumber()) {
          status = 'success';
          text = '已缴';
        } else {
          status = 'error';
          text = '待缴';
        }
        return key === 'text' ? text : status;
      },
      // 调整后进行更新
      handleAfresh(v) {
        console.log(`refresh:${v}`);
        this.getTableList();
        this.$store.dispatch(`table/getTableData`);
      },
      async getTableList(init) {
        this.loading = true;
        const { billDetails, accountPayRequestParam } = await fetch(
          {
            chargeObjectId: this.form.chargeObjectId,
            chargeObjectType: this.form.chargeObjectType,
            projectId: this.form.projectId,
            queryTypeEnum: this.queryTypeEnum,
          },
          'getReceivableMonthTotal'
        );
        // this.tableData = billDetails;
        this.accountPayRequestParam = accountPayRequestParam;

        switch (this.form.type) {
          case 'receivable-total':
            this.statistics = `应收明细${this.total}条，应收金额${this.countAmount('totalPayableAmount')}元`;
            break;
          case 'receipts-total':
            this.statistics = `已收明细${this.total}条，已收金额${this.countAmount('totalPaidAmount')}元`;
            break;
          case 'uncollected':
            this.statistics = `未收明细${this.total}条，未收金额${this.countAmount('totalPendingAmount')}元`;
            break;
          case 'arrearage-current':
            this.statistics = `未收明细${this.total}条，未收金额${this.countAmount('totalPendingAmount')}元`;
            break;
          case 'arrearage-previous':
            this.statistics = `未收明细${this.total}条，未收金额${this.countAmount('totalPendingAmount')}元`;
            break;
          default:
            break;
        }

        this.tableData = billDetails.map((i) => {
          const detailList = [];
          i.billItems.forEach((item) => {
            detailList.push(
              {
                ...item,
                lineType: '基本费',
                isCheckBasic: true,
              },
              {
                ...item,
                lineType: '违约金',
                isCheckPenalty: true,
              }
            );
          });
          return {
            id: `${i.receivableMonth} + ${i.receivableStartDate} + ${i.receivableEndDate}`,
            ...i,
            detailList,
          };
        });
        console.log(this.tableData, 'this.tableData');

        if (this.tableData.length) {
          if (init) {
            // eslint-disable-next-line prefer-destructuring
            this.activeRow = this.tableData[0];
          }
          // 设置单选
          // this.setCurrent(this.activeRow);
          // 获取第一个详情table数据
          const activeRow = this.tableData.find((i) => i.receivableMonth === this.activeRow.receivableMonth);
          this.handleCurrentChange(activeRow ?? this.tableData[0] ?? {});
        } else {
          this.handleCurrentChange({});
        }
        this.$refs.singleTable.toggleAllSelection();
        // this.$refs.singleTable.clearSelection();
        this.loading = false;
      },
      // 计算统计
      countAmount(key) {
        return this.tableData
          .reduce((pre, cur) => {
            return pre.plus(cur[key] || 0);
          }, Big(0))
          .toNumber();
      },
      // 单选选择
      async handleCurrentChange(row) {
        // to do...val调了一次为null的情况
        if (!row) return false;
        this.activeRow = row;
        this.setCurrent(this.activeRow);
        this.tableDetailData = row?.billItems || [];
      },

      // 设置行状态
      setCurrent(row) {
        this.$refs.singleTable.setCurrentRow(row);
      },

      // 左侧表格选中时，选中所有右侧表格
      handleRightTableChecked(rows) {
        const ids = rows.map((i) => i.id);
        this.tableData.forEach((row) => {
          row.detailList.forEach((ev) => {
            if (ev.lineType === '基本费') {
              ev.isCheckBasic = ids.includes(row.id);
            } else {
              ev.isCheckPenalty = ids.includes(row.id);
            }
          });
        });
      },

      // 多选计算总额
      handleSelectionChange(rows) {
        this.handleRightTableChecked(rows);
        this.multipleTable = rows;
        // 缴费总额
        this.amountTotal = rows
          .reduce((pre, cur) => {
            const amount = Big(cur.totalPayingAmount).add(cur.totalPendingAmount).toNumber();
            return pre.plus(amount || 0);
          }, Big(0))
          .toNumber();
        // 支付中
        this.amountTotalPayinging = rows
          .reduce((pre, cur) => {
            return pre.plus(cur.totalPayingAmount || 0);
          }, Big(0))
          .toNumber();
        // 未支付
        this.amountTotalPending = rows
          .reduce((pre, cur) => {
            return pre.plus(cur.totalPendingAmount || 0);
          }, Big(0))
          .toNumber();
        // 违约金
        this.liquidatedTotal = rows
          .reduce((pre, cur) => {
            return pre.plus(cur.totalPenalPendingAmount || 0);
          }, Big(0))
          .toNumber();
      },

      // 支付
      async handlePay(evName) {
        // 支付金额
        this.form.amount = this.amountTotalPending;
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
      async handleBatchMinus(key) {
        if (key === 'save') {
          const penalId = this.multipleTable.forEach((i) => i.billItems.map((j) => j.penalId));
          console.log(penalId, 'penalId');
          // await adjustBatchLiquidated()
        } else {
          this.dialogLiquidatedVisible = true;
        }
      },
    },
  };
</script>

<style lang="scss">
  .dialogReceivableDetail {
    &-amount {
      display: flex;
      justify-self: start;
      align-items: center;
      li {
        margin-right: 10px;
        // border-right: 1px solid #666;
        // padding-right: 5px;
      }
    }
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
