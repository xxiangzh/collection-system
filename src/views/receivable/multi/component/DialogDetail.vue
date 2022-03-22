<template>
  <el-dialog
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog arrearage"
    :visible.sync="dialogData.show"
    width="1300px"
    top="30px"
  >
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
            @current-change="handleCurrentChange"
          />
        </el-col>
        <el-col :span="12">
          <elm-table
            :columns="columnsDetail"
            :data="formData.data.previews && formData.data.previews[curRowIndex].contractPreviewLineList"
            :highlight-current-row="false"
            :showPagination="false"
            max-height="500"
            class="dialogUncollected-table-r"
            v-loading="loadingDetail"
            row-key="productId"
            :span-method="objectSpanMethod"
          />
        </el-col>
      </el-row>
      <div class="dialogUncollected-foot">
        <div>
          <div class="amount mb-10">
            未收合计: <span>{{ amountTotal }}</span>元
          </div>
        </div>
        <div>
          <el-button type="primary" :disabled="amountTotal <= 0">合同缴费</el-button>
        </div>
      </div>
    </div>
  </el-dialog>
</template>

<script lang="jsx">
  import Big from 'big.js';
  import { deepClone, formatTime } from '@/utils/util';
  import Api from '../service/api';

  export default {
    name: 'DialogForm',
    props: ['dialogData'],
    data() {
      return {
        curRowIndex: 0,
        columns: [
          {
            type: 'selection',
            width: 50,
            reserveSelection: true,
          },
          {
            label: '应收月份',
            prop: 'receivableMonth',
            showOverflowTooltip: true,
          },
          {
            label: '应收开始日期',
            prop: 'startDate',
            showOverflowTooltip: true,
            render: (h, { row }) => <div>{formatTime(row.startDate, '{y}-{m}-{d}')}</div>,
          },
          {
            label: '应收截止日期',
            prop: 'endDate',
            showOverflowTooltip: true,
            render: (h, { row }) => <div>{formatTime(row.endDate, '{y}-{m}-{d}')}</div>,
          },
          {
            label: '应收小计',
            prop: 'receivableAmount',
            showOverflowTooltip: true,
          },
          {
            label: '已收金额',
            prop: 'paidAmount',
            showOverflowTooltip: true,
          },
          {
            label: '支付中',
            prop: 'payingAmount',
            showOverflowTooltip: true,
          },
          {
            label: '未收金额',
            prop: 'unpaidAmount',
            showOverflowTooltip: true,
          },
        ],
        columnsDetail: [
          {
            label: '收费对象',
            prop: 'chargeObjectName',
            showOverflowTooltip: true,
          },
          {
            label: '收费项',
            prop: 'productName',
            showOverflowTooltip: true,
          },
          {
            label: '费用类别',
            prop: 'chargeObjectType',
            showOverflowTooltip: true,
          },
          {
            label: '应收金额',
            prop: 'baseReceivableAmount	',
            showOverflowTooltip: true,
          },
          {
            label: '已收金额',
            prop: 'basePaidAmount',
            showOverflowTooltip: true,
          },
          {
            label: '支付中',
            prop: 'basePayingAmount',
            showOverflowTooltip: true,
          },
          {
            label: '未收金额',
            prop: 'baseUnpaidAmount',
            showOverflowTooltip: true,
          },
          {
            label: '操作',
            width: 80,
            fixed: 'right',
            render: (h, { row }) => {
              return (
                <div>
                  <el-button type="text" size="medium" on-click={() => {}}>
                    调整
                  </el-button>
                </div>
              );
            },
          },
        ],
        dData: {},
        tableData: [],
        loading: false,
        loadingDetail: false,
        amountTotal: 0,
        liquidatedTotal: 0,
        multipleTable: [],
      };
    },
    watch: {
      'dialogData.show': {
        handler(val) {
          if (val) {
            this.dData = deepClone(this.dialogData.data);
            this.getTableList();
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
      async getTableList() {
        this.loading = true;
        // const { data } = await Api.baseApi({ ...this.dialogData.data }, this.dialogData.type);
        // this.tableData = data ?? [];
        // this.dData = { ...this.dData, ...data };
        this.loading = false;

        this.tableData = [{
          receivableMonth: '2022-03',
          detailLineList: [
            {
              basePaidAmount: '1',
              basePayingAmount: '2',
              baseReceivableAmount: '3',
              baseUnpaidAmount: '4',
              chargeObjectId: '5',
              chargeObjectName: '6',
              chargeObjectType: '7',
              contractId: '8',
              contractItemId: '9',
              penalPaidAmount: '10',
              penalPayingAmount: '11',
              penalReceivableAmount: '12',
              penalUnpaidAmount: '13',
              productId: '14',
              productName: '15',
              projectId: '16',
              receivableMonth: '17',
            },
            {
              basePaidAmount: '1',
              basePayingAmount: '2',
              baseReceivableAmount: '3',
              baseUnpaidAmount: '4',
              chargeObjectId: '5',
              chargeObjectName: '6',
              chargeObjectType: '7',
              contractId: '8',
              contractItemId: '9',
              penalPaidAmount: '10',
              penalPayingAmount: '11',
              penalReceivableAmount: '12',
              penalUnpaidAmount: '13',
              productId: '144',
              productName: '15',
              projectId: '16',
              receivableMonth: '17',
            },
            {
              basePaidAmount: '1',
              basePayingAmount: '2',
              baseReceivableAmount: '3',
              baseUnpaidAmount: '4',
              chargeObjectId: '5',
              chargeObjectName: '66',
              chargeObjectType: '7',
              contractId: '8',
              contractItemId: '9',
              penalPaidAmount: '10',
              penalPayingAmount: '11',
              penalReceivableAmount: '12',
              penalUnpaidAmount: '13',
              productId: '1444',
              productName: '15',
              projectId: '16',
              receivableMonth: '17',
            },
            {
              basePaidAmount: '1',
              basePayingAmount: '2',
              baseReceivableAmount: '3',
              baseUnpaidAmount: '4',
              chargeObjectId: '5',
              chargeObjectName: '66',
              chargeObjectType: '7',
              contractId: '8',
              contractItemId: '9',
              penalPaidAmount: '10',
              penalPayingAmount: '11',
              penalReceivableAmount: '12',
              penalUnpaidAmount: '13',
              productId: '14444',
              productName: '15',
              projectId: '16',
              receivableMonth: '17',
            },
          ]
        }]

        this.tableDetailData = this.tableData[0].detailLineList
      },

      // 多选计算总额
      handleSelectionChange(rows) {
        this.multipleTable = rows;
        this.amountTotal = rows.reduce((pre, cur) => {
          return pre.plus(cur.adjustedReceivableAmount || 0);
        }, Big(0));
        this.liquidatedTotal = rows.reduce((pre, cur) => {
          return pre.plus(cur.penaltyAmount || 0);
        }, Big(0));
      },
      handleCurrentChange() {

      },
      objectSpanMethod({ row, column, rowIndex }) {
        // 拿到当前table中数据
        const data = this.tableDetailData;
        // 当前位置的值
        const cellValue = row[column.property];
        // 需要合并的字段（进行合并行的prop）
        const sortArr = ['chargeObjectName'];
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
