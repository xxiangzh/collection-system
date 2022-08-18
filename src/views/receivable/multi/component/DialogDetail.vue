<template>
  <div>
    <el-dialog :title="dialogData.title" lock-scroll class="normal-dialog" :visible.sync="dialogData.show" width="90%" top="30px">
      <div>
        <el-row class="dialogUncollected-table">
          <el-col :span="12">
            <elm-table
              ref="multipleTable"
              :columns="columns"
              :data="tableData"
              highlight-current-row
              :showPagination="false"
              class="dialogUncollected-table-l"
              height="550"
              row-key="receivableMonth"
              v-loading="loading"
              @selection-change="handleSelectionChange"
              @select="handleSelect"
              @current-change="(v) => (curRowIndex = tableData.findIndex((i) => v.receivableMonth === i.receivableMonth))"
            />
          </el-col>
          <el-col :span="12">
            <elm-table
              :columns="columnsDetail"
              :data="tableData[curRowIndex] && tableData[curRowIndex].detailList"
              :highlight-current-row="false"
              :showPagination="false"
              max-height="530"
              v-loading="loading"
              class="dialogUncollected-table-r"
              :span-method="objectSpanMethod"
            />
          </el-col>
        </el-row>
        <div class="dialogUncollected-foot">
          <div style="display: flex; align-items: center">
            <div class="amount">
              未收合计: <span>{{ totalData.amountTotal }}</span
              >元
            </div>
          </div>
          <div>
            <el-button
              type="primary"
              :disabled="totalData.amountTotal <= 0"
              @click="
                dialogContractPay = {
                  show: true,
                  data: { totalData, multipleTable, ...dData },
                }
              "
              >合同缴费</el-button
            >
          </div>
        </div>
      </div>
    </el-dialog>

    <!-- 调整和减免 -->
    <DialogAdjustReduce :dialogData="dialogAdjustReduceData" @after="refreshDialog" />

    <!-- 合同缴费 -->
    <ContractPay :dialogData="dialogContractPay" @after="refreshDialog" />
  </div>
</template>

<script lang="jsx">
  import Big from 'big.js';
  import { mapActions } from 'vuex';
  import { deepClone, formatTime } from '@/utils/util';
  import Api from '../service/api';
  import DialogAdjustReduce from './DialogAdjustReduce.vue';
  import ContractPay from './ContractPay.vue';

  export default {
    name: 'DialogDetail',
    props: ['dialogData'],
    components: {
      DialogAdjustReduce,
      ContractPay,
    },
    data() {
      return {
        curRowIndex: 0,
        columns: [
          {
            type: 'selection',
            minWidth: 14,
            reserveSelection: true,
          },
          {
            label: '应收月份',
            prop: 'receivableMonth',
            minWidth: 1,
            showOverflowTooltip: true,
            render: (h, { row }) => <div>{formatTime(row.startDate, '{y}-{m}')}</div>,
          },
          {
            label: '应收开始日期',
            prop: 'startDate',
            minWidth: 1,
            showOverflowTooltip: true,
            render: (h, { row }) => <div>{formatTime(row.startDate, '{y}-{m}-{d}')}</div>,
          },
          {
            label: '应收截止日期',
            prop: 'endDate',
            minWidth: 1,
            showOverflowTooltip: true,
            render: (h, { row }) => <div>{formatTime(row.endDate, '{y}-{m}-{d}')}</div>,
          },
          {
            label: '应收小计',
            minWidth: 1,
            prop: 'receivableAmount',
            showOverflowTooltip: true,
          },
          {
            label: '已收金额',
            minWidth: 1,
            prop: 'paidAmount',
            showOverflowTooltip: true,
          },
          {
            label: '支付中',
            minWidth: 1,
            prop: 'payingAmount',
            showOverflowTooltip: true,
          },
          {
            label: '未收金额',
            minWidth: 1,
            prop: 'unpaidAmount',
            showOverflowTooltip: true,
          },
        ],
        columnsDetail: [
          {
            label: '计费对象',
            prop: 'chargeObjectName',
          },
          {
            label: '收费项',
            prop: 'productName',
          },
          {
            label: '费用类别',
            prop: 'lineType',
            showOverflowTooltip: true,
          },
          {
            label: '应收金额',
            prop: 'baseReceivableAmount',
            showOverflowTooltip: true,
            render: (h, { row }) => {
              return <div>{row.lineType === '基本费' ? row.baseReceivableAmount : row.penalReceivableAmount}</div>;
            },
          },
          {
            label: '已收金额',
            prop: 'basePaidAmount',
            showOverflowTooltip: true,
            render: (h, { row }) => {
              return <div>{row.lineType === '基本费' ? row.basePaidAmount : row.penalPaidAmount}</div>;
            },
          },
          {
            label: '支付中',
            prop: 'basePayingAmount',
            showOverflowTooltip: true,
            render: (h, { row }) => {
              return <div>{row.lineType === '基本费' ? row.basePayingAmount : row.penalPayingAmount}</div>;
            },
          },
          {
            label: '未收金额',
            prop: 'baseUnpaidAmount',
            showOverflowTooltip: true,
            render: (h, { row }) => {
              return (
                <div
                  style={
                    (row.lineType === '基本费' && Number(row.baseUnpaidAmount) !== 0) ||
                    (row.lineType !== '基本费' && Number(row.penalUnpaidAmount) !== 0)
                      ? 'color: #F55023'
                      : ''
                  }
                >
                  {row.lineType === '基本费' ? row.baseUnpaidAmount : row.penalUnpaidAmount}
                </div>
              );
            },
          },
          {
            label: '操作',
            width: 80,
            fixed: 'right',
            render: (h, { row }) => {
              const store = this.$store.state.menu?.buttonData || [];
              const btnCode = store[this.$router.currentRoute.path]?.button || [];
              return (
                <div>
                  {row.lineType === '基本费' ? (
                    <el-button
                      type="text"
                      size="medium"
                      disabled={Number(row.baseUnpaidAmount) === 0 || (!btnCode.includes('IS_ADJUST') && !row.isAdjust)}
                      on-click={() => {
                        this.dialogAdjustReduceData = {
                          show: true,
                          type: row.lineType,
                          title: '调整金额',
                          data: row,
                        };
                      }}
                    >
                      调整
                    </el-button>
                  ) : (
                    <el-button
                      type="text"
                      size="medium"
                      disabled={!row.penalId || !(Number(row.penalUnpaidAmount) > 0)}
                      on-click={() => {
                        this.dialogAdjustReduceData = {
                          show: true,
                          type: row.lineType,
                          title: '减免违约金',
                          data: row,
                        };
                      }}
                    >
                      减免
                    </el-button>
                  )}
                </div>
              );
            },
          },
        ],
        dData: {},
        tableData: [],
        loading: false,
        totalData: {
          amountTotal: 0,
          penalTotal: 0,
          baseTotal: 0,
        },
        multipleTable: [],

        // 调整和减免
        dialogAdjustReduceData: {
          show: false,
          type: '',
          title: '',
          data: {},
        },
        dialogContractPay: {
          show: false,
          data: {},
        },
      };
    },
    watch: {
      'dialogData.show': {
        async handler(val) {
          if (val) {
            this.dData = deepClone(this.dialogData.data);
            await this.getTableList();
            this.$refs.multipleTable.toggleAllSelection();
          } else {
            // 关闭时初始化
            this.dData = {};
            this.tableData = [];
            this.$refs.multipleTable.clearSelection();
          }
        },
      },
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      async getTableList() {
        this.loading = true;
        const { data } = await Api.baseApi({ ...this.dialogData.data }, this.dialogData.type);
        this.dData = { ...this.dData, ...data };
        this.tableData = data.map((i) => {
          const detailList = [];
          i.detailLineList.forEach((item) => {
            detailList.push(
              {
                ...item,
                lineType: '基本费',
              },
              {
                ...item,
                lineType: '违约金',
              }
            );
          });
          return {
            id: `${i.receivableMonth} + ${i.receivableStartDate} + ${i.receivableEndDate}`,
            ...i,
            detailList,
          };
        });
        this.multipleTable = this.tableData.filter((v) =>
          this.multipleTable.map((i) => i.contractPreviewId).includes(v.contractPreviewId)
        );
        this.loading = false;
      },
      // 多选计算总额
      handleSelectionChange(rows) {
        this.multipleTable = rows;
        // 总额计算
        this.totalData.amountTotal = Number(
          rows.reduce((pre, cur) => {
            return pre.plus(cur.unpaidAmount || 0);
          }, Big(0))
        );
        // 基本费
        this.totalData.baseTotal = Number(
          rows.reduce((pre, cur) => {
            return pre.plus(cur.baseUnpaidAmount || 0);
          }, Big(0))
        );
        // 违约金
        this.totalData.penalTotal = Number(
          rows.reduce((pre, cur) => {
            return pre.plus(cur.penalUnpaidAmount || 0);
          }, Big(0))
        );
      },

      handleSelect(rows, row) {
        if (rows.map((el) => el.id).includes(row.id)) {
          this.$refs.multipleTable.setCurrentRow(row);
        }
      },
      // 合并单元格
      objectSpanMethod({ row, column, rowIndex }) {
        // 拿到当前table中数据
        const data = this.tableData[this.curRowIndex].detailList;
        // 当前位置的值
        const cellValue = row[column.property];
        // 需要合并的字段（进行合并行的prop）
        const sortArr = ['chargeObjectName', 'productName'];
        if (cellValue && sortArr.includes(column.property)) {
          const prevRow = data[rowIndex - 1]; // 获取到上一条数据
          let nextRow = data[rowIndex + 1]; // 下一条数据
          if (prevRow && prevRow[column.property] === cellValue) {
            // 当有上一条数据，并且和当前值相等时
            return { rowspan: 0, colspan: 0 };
          } else {
            let countRowspan = 1;
            while (nextRow && nextRow[column.property] === cellValue) {
              // 当有下一条数据并且和当前值相等时,获取新的下一条
              nextRow = data[++countRowspan + rowIndex];
            }
            if (countRowspan > 1) {
              return { rowspan: countRowspan, colspan: 1 };
            }
          }
        }
      },
      // 请求之后刷新弹窗
      async refreshDialog() {
        await this.getTableList();
        this.handleSelectionChange(this.multipleTable);
        this.getTableData();
      },
    },
  };
</script>

<style lang="scss">
  .dialogUncollected {
    &-table {
      background: #f9f9f9;
      border: 1px solid #dddddd;
      &-l {
        .el-table::before {
          height: 0px;
        }
        .el-table--border {
          border: 0px;
        }
      }
      &-r {
        padding: 10px;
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
