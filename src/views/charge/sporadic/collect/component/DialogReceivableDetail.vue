/* eslint-disable prefer-destructuring */
<template>
  <el-dialog
    @close="handleClick('cancel')"
    title="未收合计"
    custom-class="reset-style"
    lock-scroll
    append-to-body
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
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="formData.data"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        :btnList="formData.btnList"
        inline
        label-position="left"
        label-width="auto"
        @handleClick="handleSearch"
      />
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
            @select="handleSelect"
          />
        </el-col>
        <el-col :span="14">
          <linkage-table
            :tableData="activeRow.detailList"
            :loading="loading"
            @action="handleClick"
            @customAmount="handleParentTable"
          ></linkage-table>
        </el-col>
      </el-row>
      <div class="dialogReceivableDetail-foot">
        <div>
          <div>
            <el-radio-group v-model="payRange" @change="handlePayRange">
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
            </ul>
          </div>
        </div>
        <div>
          <el-button type="primary" @click="handleConfirm">确认</el-button>
        </div>
      </div>
    </div>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import Big from 'big.js';
  import LinkageTable from './LinkageTable.vue';
  import { useProject } from '@/hooks/event/useProject';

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
      LinkageTable,
    },
    data() {
      return {
        dialogLiquidatedVisible: false,
        dialogVisible: true,
        dialogPayShow: false,
        dialogAdjustAmountShow: false,
        form: {},
        formData: {
          ref: null,
          data: {
            productIdList: [],
            receivableMonthList: null,
          },
          rules: {},
          btnList: [
            { label: '查询', type: 'primary', event: 'search' },
            // { label: '重置', type: 'default', event: 'reset' },
          ],
          fieldList: [
            {
              label: '收费项',
              value: 'productIdList',
              type: 'select',
              list: 'productList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                multiple: true,
                'collapse-tags': true,
                clearable: true,
              },
            },
            {
              label: '应收月份',
              value: 'receivableMonthList',
              type: 'date',
              el: {
                type: 'monthrange',
                'value-format': 'yyyy-MM-dd',
              },
            },
            {
              type: 'button',
              className: 'form-item--btns',
            },
          ],
        },
        listTypeInfo: {},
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
            fixed: 'left',
            showOverflowTooltip: true,
          },
          // {
          //   label: '应收开始日期',
          //   prop: 'receivableStartDate',
          //   showOverflowTooltip: true,
          // },
          // {
          //   label: '应收截止日期',
          //   prop: 'receivableEndDate',
          //   showOverflowTooltip: true,
          // },
          {
            label: '客户名称',
            prop: 'customerName',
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
        payRange: 'ALL',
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
        // dialogParams: {},
        basicCheckedList: [], // 基本费勾选的数据
        penalCheckedList: [], // 违约金勾选的数据
        tableControl: 'left', // 左边表格控制选择框还是右边表格控制选择框
      };
    },
    watch: {
      multipleTable: {
        handler() {
          console.log(1, '1');
          const getType = () => {
            if (this.multipleTable.length === 0) {
              return [];
            }
            let isAllBasic = true; // 全部基本费
            let isNoBasic = true; // 全部没有基本费
            let isAllPenalty = true; // 全部违约金
            let isNoPenalty = true; // 全部没有违约金
            this.multipleTable.forEach((row) => {
              row.detailList
                .filter((el) => {
                  if (el.lineType === '基本费') {
                    return !this.getStatusIsPay(el.productPayingAmount, el.productPendingAmount);
                  } else {
                    return !this.getStatusIsPay(el.penalPayingAmount, el.penalPendingAmount);
                  }
                })
                .forEach((item) => {
                  if (Object.prototype.hasOwnProperty.call(item, 'isCheckBasic')) {
                    item.isCheckBasic ? (isNoBasic = false) : (isAllBasic = false);
                  }
                  if (Object.prototype.hasOwnProperty.call(item, 'isCheckPenalty')) {
                    item.isCheckPenalty ? (isNoPenalty = false) : (isAllPenalty = false);
                  }
                });
            });
            return [isAllBasic, isNoBasic, isAllPenalty, isNoPenalty];
          };
          const [isAllBasic, isNoBasic, isAllPenalty, isNoPenalty] = getType();
          console.log(isAllBasic, isNoBasic, isAllPenalty, isNoPenalty);
          if (isAllBasic && isAllPenalty) {
            this.payRange = 'ALL';
          } else if (isAllBasic && isNoPenalty) {
            this.payRange = 'BASE';
          } else if (isAllPenalty && isNoBasic) {
            this.payRange = 'PENAL';
          } else {
            this.payRange = 'CUSTOM';
          }
        },
        deep: true,
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
        projectName: useProject().projectName,
        projectId: useProject().projectId,
      };
      this.listTypeInfo.productList = await this.getSelectData({
        apiName: 'productList',
        params: { projectId: useProject().projectId },
      });

      await this.getTableList('init');
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async getTableList(init, param = {}) {
        this.loading = true;
        await setTimeout(
          async () => {
            this.amountTotalPending = 0;
            const params = {
              chargeObjectId: this.form.chargeObjectId,
              chargeObjectType: this.form.chargeObjectType,
              projectId: this.form.projectId,
              queryTypeEnum: 'TOTAL_PENDING',
              ...param,
            };
            const { billDetails, accountPayRequestParam } = await fetch(params, 'getReceivableMonthTotal');
            // this.tableData = billDetails;
            this.accountPayRequestParam = accountPayRequestParam;

            this.tableData = billDetails.map((i) => {
              const detailList = [];
              i.billItems.forEach((item) => {
                // 若当前基本费或者违约金已支付，则不勾选
                const basicIsPay = this.getStatusIsPay(item.productPayingAmount, item.productPendingAmount);
                const penaltyIsPay = this.getStatusIsPay(item.penalPayingAmount, item.penalPendingAmount);
                detailList.push(
                  {
                    ...item,
                    receivableMonth: i.receivableMonth,
                    lineType: '基本费',
                    isCheckBasic: !basicIsPay,
                  },
                  {
                    ...item,
                    receivableMonth: i.receivableMonth,
                    lineType: '违约金',
                    isCheckPenalty: !penaltyIsPay,
                  }
                );
              });
              return {
                id: `${i.receivableMonth} + ${i.customerId} + ${i.customerType} + ${i.customerName}`,
                ...i,
                detailList,
              };
            });

            if (this.tableData.length) {
              this.$refs.singleTable.clearSelection();
              if (init === 'init') {
                // eslint-disable-next-line prefer-destructuring
                this.activeRow = this.tableData[0];
                this.$refs.singleTable.toggleAllSelection();
              }
              // 获取第一个详情table数据
              const activeRow = this.tableData.find((i) => i.receivableMonth === this.activeRow.receivableMonth);
              this.handleCurrentChange(activeRow ?? this.tableData[0] ?? {});
            } else {
              this.handleCurrentChange({});
            }
            this.loading = false;
          },
          init === 'collect-refresh' ? 3000 : 0
        );
      },

      handlePayRange(val) {
        this.multipleTable.forEach((row) => {
          row.detailList.forEach((item) => {
            if (Object.prototype.hasOwnProperty.call(item, 'isCheckBasic')) {
              switch (val) {
                case 'ALL':
                case 'BASE':
                  // item.isCheckBasic = true;
                  item.isCheckBasic = true && !this.getStatusIsPay(item.productPayingAmount, item.productPendingAmount);
                  break;
                case 'PENAL':
                case 'CUSTOM':
                  item.isCheckBasic = false;
                  break;
                default:
                  break;
              }
            }
            if (Object.prototype.hasOwnProperty.call(item, 'isCheckPenalty')) {
              switch (val) {
                case 'ALL':
                case 'PENAL':
                  // item.isCheckPenalty = true;
                  item.isCheckPenalty = true && !this.getStatusIsPay(item.penalPayingAmount, item.penalPendingAmount);
                  break;
                case 'BASE':
                case 'CUSTOM':
                  item.isCheckPenalty = false;
                  break;
                default:
                  break;
              }
            }
          });
        });
        this.handleParentTable();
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

      // 是否已缴
      getStatusIsPay(paying, pending) {
        let isPayed;
        if (Big(paying).toNumber()) {
          isPayed = true;
        } else if (!Big(paying).toNumber() && !Big(pending).toNumber()) {
          isPayed = true;
        } else {
          isPayed = false;
        }
        return isPayed;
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
                ev.isCheckBasic = ids.includes(row.id) && !this.getStatusIsPay(ev.productPayingAmount, ev.productPendingAmount);
              } else {
                ev.isCheckPenalty = ids.includes(row.id) && !this.getStatusIsPay(ev.penalPayingAmount, ev.penalPendingAmount);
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

      // 勾选高亮当前行
      handleSelect(rows, row) {
        if (rows.map((el) => el.id).includes(row.id)) {
          this.setCurrent(row);
        }
      },

      handleSearch() {
        const monthArray = this.formData.data.receivableMonthList;
        const monthList = this.formData.data.receivableMonthList ? this.getYearAndMonth(monthArray[0], monthArray[1]) : [];
        const receivableMonthList = monthList.map((item) => {
          return {
            receivableMonth: item,
          };
        });
        this.getTableList('init', { ...this.formData.data, receivableMonthList });
      },

      getYearAndMonth(start, end) {
        const result = [];
        const starts = start.split('-');
        const ends = end.split('-');
        let staYear = parseInt(starts[0], 10);
        let staMon = parseInt(starts[1], 10);
        const endYear = parseInt(ends[0], 10);
        const endMon = parseInt(ends[1], 10);
        while (staYear <= endYear) {
          if (staYear === endYear) {
            while (staMon <= endMon) {
              const str = `${staYear}-${staMon >= 10 ? staMon : `0${staMon}`}`;
              result.push(str);
              staMon++;
            }
            staYear++;
          } else {
            if (staMon > 12) {
              staMon = 1;
              staYear++;
            }
            const str = `${staYear}-${staMon >= 10 ? staMon : `0${staMon}`}`;
            result.push(str);
            staMon++;
          }
        }
        return result;
      },

      handleConfirm() {
        const payOrders = [];
        const payPenals = [];
        this.basicCheckedList = [];
        this.penalCheckedList = [];
        // 整合数据
        // this.multipleTable.forEach((el) => {
        this.tableData.forEach((el) => {
          el.detailList.forEach((item) => {
            if (item.isCheckBasic) {
              // PC 端传值
              // 向unPayOrderList中添加 receivableMonth和productId
              const newPayOrders = item.unPayOrderList.map((v) => {
                return {
                  receivableMonth: item.receivableMonth,
                  productId: item.productId,
                  ...v,
                };
              });
              payOrders.push(...newPayOrders);
              this.basicCheckedList.push({
                parentId: el.id,
                childId: item.productId,
              });
              delete item.productPaidAmount_after;
              delete item.productPendingAmount_after;
              item.productPaidAmount_after = this.Big(item.productPaidAmount).plus(item.productPendingAmount).toNumber();
              item.productPendingAmount_after = '0.00';
            }
            // 将勾选中的数据进行保存 便于刷新后重新勾选上
            item.isCheckPenalty &&
              this.penalCheckedList.push({
                parentId: el.id,
                childId: item.productId,
              });
            if (item.isCheckPenalty && !!Number(item.penalPendingAmount)) {
              // PC 端传值
              payPenals.push({
                penalPendingAmount: item.penalPendingAmount,
                productId: item.productId,
                receivableMonth: item.receivableMonth,
                relationOrderId: item.relationOrderId,
              });
              delete item.penalPaidAmount_after;
              delete item.penalPendingAmount_after;
              item.penalPaidAmount_after = this.Big(item.penalPaidAmount).plus(item.penalPendingAmount).toNumber();
              item.penalPendingAmount_after = '0.00';
            }
          });
        });

        this.$emit('confirm', {
          payOrders,
          payPenals,
          amountTotalPending: this.amountTotalPending,
        });
        this.$emit('input', false);
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          // case 'adjust':
          //   this.uData = { ...row, ...this.form, type: 'adjust' };
          //   this.dialogAdjustAmountShow = true;
          //   break;
          // case 'liquidated':
          //   this.uData = { ...row, ...this.form, type: 'liquidated' };
          //   this.dialogAdjustAmountShow = true;
          //   break;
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

<style lang="scss" scoped>
  .dialogReceivableDetail {
    .project {
      font-size: 16px;
      font-weight: bolder;
      color: #1b355a;
    }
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
      .waring-color {
        color: #f55023;
      }
      .amount {
        color: #1b355a;
        span {
          color: #f55023;
          font-weight: bolder;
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
