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
      <collect-table
        ref="collectTableRef"
        class="collect-table"
        hideOperate
        :tableData="tableData"
        :columns="columns"
        :loading="loading"
        @checkedAmount="checkedAmount"
        @handleCheckedRow="handleCheckedRow"
        @action="handleClick"
      />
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
  // import LinkageTable from './LinkageTable.vue';
  import CollectTable from '@/components/CollectTable/index.vue';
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
      CollectTable,
      // LinkageTable,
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
            this.$refs.collectTableRef.initFlag = false;
            this.tableData = [];
            this.tableData = billDetails.map((i) => {
              const detailList = [];
              i.billItems.forEach((item) => {
                // 若当前基本费或者违约金已支付，则不勾选
                const basicIsPay = this.getStatusIsPay(item.productPayingAmount, item.productPendingAmount);
                const penaltyIsPay = this.getStatusIsPay(item.penalPayingAmount, item.penalPendingAmount);
                detailList.push(
                  {
                    ...item,
                    lineType: '基本费',
                    isCheckBasic: !basicIsPay,
                  },
                  {
                    ...item,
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
                  item.isCheckBasic =
                    this.getFeeStatusStr(item.productPayingAmount, item.productPendingAmount, 'status') !== 'success';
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
                  item.isCheckPenalty =
                    this.getFeeStatusStr(item.penalPayingAmount, item.penalPendingAmount, 'status') !== 'success';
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
        // this.handleParentTable();
      },

      getFeeStatusStr(paying, pending, key) {
        let status = '';
        let text = '';
        if (Big(paying).toNumber()) {
          status = 'success';
          text = '支付中';
        } else if (!Big(paying).toNumber() && !Big(pending).toNumber()) {
          status = 'success';
          text = '已缴';
        } else {
          status = 'error';
          text = '待缴';
        }
        return key === 'text' ? text : status;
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

      handleCheckedRow(row) {
        this.multipleTable = row;
      },

      checkedAmount(val) {
        this.amountTotalPending = val;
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
      handleClick(evName, row) {
        switch (evName) {
          case 'payRange': // 当手动勾选表格时，将勾选状态改为自定义
            this.payRange = row;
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
    }
    &-foot {
      display: flex;
      justify-content: space-between;
      border: 1px solid #dddddd;
      border-top: 0px solid #dddddd;
      padding: 15px 10px;
      .amount {
        color: #1b355a;
        span {
          color: #f55023;
          font-weight: bolder;
        }
      }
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
