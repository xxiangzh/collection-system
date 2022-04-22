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
        <!-- <el-button @click="handleBatchMinus" v-if="isShowAmount" :disabled="liquidatedTotal <= 0 || amountTotalPending === 0"
          >批量减免违约金</el-button
        > -->
      </div>
      <!-- <div class="sub-descript">
        <svg-icon name="warning"></svg-icon>
        {{ statistics }}
      </div> -->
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
          <!-- @select-all="handleSelectAll" -->
        </el-col>
        <el-col :span="14">
          <linkage-table
            :tableData="activeRow.detailList"
            @action="handleClick"
            @customAmount="handleParentTable"
          ></linkage-table>
        </el-col>
      </el-row>
      <div class="dialogReceivableDetail-foot" v-if="isShowAmount">
        <div>
          <div>
            <el-radio-group v-model="payRange">
              <el-radio label="ALL">全部</el-radio>
              <el-radio label="BASE">全部基本费</el-radio>
              <el-radio label="PENAL">全部违约金</el-radio>
              <el-radio label="CUSTOM">自定义</el-radio>
            </el-radio-group>
          </div>
          <div class="amount mt-10">
            <ul class="dialogReceivableDetail-amount">
              <li
                >合计：<span>{{ amountTotalPending }}</span
                >元</li
              >
              <!-- <li v-if="amountTotalPayinging"
                >支付中：<span :style="{ color: '#2D73DA' }">{{ amountTotalPayinging }}</span
                >元</li
              >
              <li v-if="amountTotalPayinging"
                >待支付：<span>{{ amountTotalPending }}</span
                >元</li
              > -->
            </ul>
          </div>
          <!-- <div class="liquidated">违约金：{{ liquidatedTotal }} 元</div> -->
        </div>
        <div>
          <el-button type="primary" @click="handlePay" :disabled="amountTotalPending <= 0">收费</el-button>
          <!-- <el-button type="primary" @click="handlePay('scan')" :disabled="amountTotalPending <= 0">扫码支付</el-button>
          <el-button type="primary" @click="handlePay('cash')" :disabled="amountTotalPending <= 0">现金支付</el-button> -->
        </div>
      </div>
    </div>
    <!-- 支付方式选择缴费 -->
    <dialog-pay-type
      v-if="dialogPayType.show"
      v-model="dialogPayType.show"
      :dialogData="dialogPayType"
      @after="getTableList"
    ></dialog-pay-type>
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
  import { deepClone } from '@/utils/util';
  import LinkageTable from './LinkageTable.vue';
  import { useProject } from '@/hooks/event/useProject';
  // import { ownerMobileUrl } from '@/configs/baseUrl';
  // import { cashPay, setPay } from '@/api/common';
  import AdjustAmount from './AdjustAmount.vue';
  import DialogPayType from './DialogPayType.vue';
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
      DialogPayType,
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
        tableData: [],
        loading: false,
        // amountTotal: 0, // 总金额（包括支付中和待支付）
        liquidatedTotal: 0,
        amountTotalPending: 0, // 待支付(总金额)
        amountTotalPayinging: 0, // 支付中
        activeRow: {},
        dialogTitle: '',
        // statistics: '',
        queryTypeEnum: '',
        accountPayRequestParam: null,
        multipleTable: [],
        dialogPayType: {
          // 传给收费弹窗参数
          show: false,
          data: {},
        },
        tableControl: 'left', // 左边表格控制选择框还是右边表格控制选择框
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
      payRange: {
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
            return 'ALL';
          } else if (isAllBasic && isNoPenalty) {
            return 'BASE';
          } else if (isAllPenalty && isNoBasic) {
            return 'PENAL';
          } else {
            return 'CUSTOM';
          }
        },
        set(val) {
          switch (val) {
            case 'ALL':
              this.tableData.forEach((row) => {
                row.detailList.forEach((item) => {
                  if (Object.prototype.hasOwnProperty.call(item, 'isCheckBasic')) {
                    item.isCheckBasic = true;
                  }
                  if (Object.prototype.hasOwnProperty.call(item, 'isCheckPenalty')) {
                    item.isCheckPenalty = true;
                  }
                });
              });
              break;
            case 'BASE':
              this.tableData.forEach((row) => {
                row.detailList.forEach((item) => {
                  if (Object.prototype.hasOwnProperty.call(item, 'isCheckBasic')) {
                    item.isCheckBasic = true;
                  }
                  if (Object.prototype.hasOwnProperty.call(item, 'isCheckPenalty')) {
                    item.isCheckPenalty = false;
                  }
                });
              });
              break;
            case 'PENAL':
              this.tableData.forEach((row) => {
                row.detailList.forEach((item) => {
                  if (Object.prototype.hasOwnProperty.call(item, 'isCheckBasic')) {
                    item.isCheckBasic = false;
                  }
                  if (Object.prototype.hasOwnProperty.call(item, 'isCheckPenalty')) {
                    item.isCheckPenalty = true;
                  }
                });
              });
              break;
            case 'CUSTOM':
              this.$refs.singleTable.clearSelection();
              break;

            default:
              break;
          }
          this.handleParentTable();
        },
      },
      // isAllSelected() {
      //   let isAllSelect = true;
      //   this.tableData.forEach((el) => {
      //     isAllSelect = el.detailList.every((item) => {
      //       return item.isCheckBasic || item.isCheckPenalty;
      //     });
      //   });
      //   console.log(isAllSelect, 'copmuted');
      //   return isAllSelect;
      // },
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
      // getFeeStatusStr(row, key) {
      //   let status = '';
      //   let text = '';
      //   if (Big(row.payingAmount).toNumber()) {
      //     status = 'success';
      //     text = '支付中';
      //   } else if (!Big(row.payingAmount).toNumber() && !Big(row.pendingAmount).toNumber()) {
      //     status = 'success';
      //     text = '已缴';
      //   } else {
      //     status = 'error';
      //     text = '待缴';
      //   }
      //   return key === 'text' ? text : status;
      // },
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

        // switch (this.form.type) {
        //   case 'receivable-total':
        //     this.statistics = `应收明细${this.total}条，应收金额${this.countAmount('totalPayableAmount')}元`;
        //     break;
        //   case 'receipts-total':
        //     this.statistics = `已收明细${this.total}条，已收金额${this.countAmount('totalPaidAmount')}元`;
        //     break;
        //   case 'uncollected':
        //     this.statistics = `未收明细${this.total}条，未收金额${this.countAmount('totalPendingAmount')}元`;
        //     break;
        //   case 'arrearage-current':
        //     this.statistics = `未收明细${this.total}条，未收金额${this.countAmount('totalPendingAmount')}元`;
        //     break;
        //   case 'arrearage-previous':
        //     this.statistics = `未收明细${this.total}条，未收金额${this.countAmount('totalPendingAmount')}元`;
        //     break;
        //   default:
        //     break;
        // }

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
        // this.flag = true;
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
      // 计算统计当前勾选金额
      countAmountChecked() {
        let amount = 0;
        this.tableData.forEach((item) => {
          item.detailList.forEach((el) => {
            if (el.isCheckBasic) {
              amount = Big(amount)
                .plus(el.productPendingAmount * 1)
                .toNumber();
            }
            if (el.isCheckPenalty) {
              amount = Big(amount)
                .plus(el.penalPendingAmount * 1)
                .toNumber();
            }
          });
        });
        this.amountTotalPending = amount;
      },
      handleParentTable() {
        this.countAmountChecked();
        this.tableData.forEach((item) => {
          item.parentChecked = false;
          item.parentChecked = item.detailList.some((el) => {
            return el.isCheckBasic || el.isCheckPenalty;
          });
          this.tableControl = 'right';
          this.$refs.singleTable.toggleRowSelection(item, item.parentChecked);
          this.tableControl = 'left';
        });
      },
      // 单选选择
      async handleCurrentChange(row) {
        // to do...val调了一次为null的情况
        if (!row) return false;
        this.activeRow = row;
        this.setCurrent(this.activeRow);
      },

      // 设置行状态
      setCurrent(row) {
        this.$refs.singleTable.setCurrentRow(row);
      },

      // 左侧表格选中时，选中所有右侧表格
      handleRightTableChecked(rows) {
        if (this.tableControl !== 'right') {
          // 当是左边表格选中时（为了区别右边控制左边继而控制右边的情况）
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
        }
      },

      // 多选
      handleSelectionChange(rows) {
        this.handleRightTableChecked(rows);
        this.countAmountChecked();
        this.multipleTable = rows;
      },

      // 全选 TODO: 解决全选问题
      // handleSelectAll() {
      //   const a = this.isAllSelected();
      //   console.log(a, 'this.flag1');
      //   console.log(this.flag, 'this.flag2');
      //   if (this.isAllSelected() && !this.flag) {
      //     this.payRange = 'CUSTOM';
      //     console.log(11111);
      //   } else if (!this.isAllSelected()) {
      //     this.payRange = 'ALL';
      //     console.log(22222);
      //   }
      //   this.flag = false;
      // },

      // isAllSelected() {
      //   let isAllSelect = true;
      //   return this.tableData.every((el) => {
      //     console.log(isAllSelect, 'isAllSelect');
      //     isAllSelect = el.detailList.every((item) => {
      //       return item.isCheckBasic || item.isCheckPenalty;
      //     });
      //     return isAllSelect;
      //   });
      // },

      handlePay() {
        // const { multipleTable } = this;
        const multipleTable = deepClone(this.multipleTable);
        const payOrders = [];
        const payPenals = [];
        // 整合数据
        multipleTable.forEach((el) => {
          el.detailList.forEach((item) => {
            if (item.isCheckBasic) {
              // PC 端传值
              payOrders.push(...item.unPayOrderList);
            } else {
              // 移动端传值
              // 当未勾选时，传到移动端的基本费数值置为0
              item.productPayableAmount = 0;
              item.payingAmount = 0;
              item.productPaidAmount = 0;
              // 将违约金也置0，便于合并
              item.penalPayableAmount = 0;
              item.payingAmount = 0;
              item.penalPaidAmount = 0;
            }
            if (item.isCheckPenalty && !!Number(item.penalPendingAmount)) {
              // PC 端传值
              payPenals.push({
                penalPendingAmount: item.penalPendingAmount,
                productId: item.productId,
                relationOrderId: item.relationOrderId,
              });
            } else {
              // 移动端传值
              // 当未勾选时，传到移动端的违约金数值置为0
              item.penalPayableAmount = 0;
              item.payingAmount = 0;
              item.penalPaidAmount = 0;
              // 将基本费也置0，便于合并
              item.productPayableAmount = 0;
              item.payingAmount = 0;
              item.productPaidAmount = 0;
            }
          });
        });
        // 将基本费和违约金合并为一行
        const list = multipleTable.map((el) => {
          const arr = [];
          el.detailList.forEach((item) => {
            if (arr.length !== 0 && arr[arr.length - 1].productId === item.productId) {
              arr[arr.length - 1] = {
                ...arr[arr.length - 1],
                ...item,
              };
            } else {
              arr.push(item);
            }
          });
          return {
            ...el,
            billItems: arr, // 覆盖billItems，供移动端使用
          };
        });
        this.dialogPayType = {
          show: true,
          data: {
            amountTotalPending: this.amountTotalPending,
            form: {
              ...this.form,
              accountPayRequestParam: this.accountPayRequestParam,
              payRange: this.payRange,
              payOrders,
              payPenals,
              list,
              multipleTable: this.multipleTable,
            },
          },
        };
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
