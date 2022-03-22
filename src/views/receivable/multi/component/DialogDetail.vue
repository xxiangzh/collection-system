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
              @current-change="(v) => (curRowIndex = tableData.findIndex((i) => v.receivableMonth === i.receivableMonth))"
            />
          </el-col>
          <el-col :span="12">
            <elm-table
              :columns="columnsDetail"
              :data="tableData[curRowIndex] && tableData[curRowIndex].detailList"
              :highlight-current-row="false"
              :showPagination="false"
              max-height="500"
              class="dialogUncollected-table-r"
              :span-method="objectSpanMethod"
            />
          </el-col>
        </el-row>
        <div class="dialogUncollected-foot">
          <div style="display: flex; align-items: center">
            <div class="amount">
              未收合计: <span>{{ amountTotal }}</span
              >元
            </div>
          </div>
          <div>
            <!-- <el-button type="primary" :disabled="amountTotal <= 0">合同缴费</el-button> -->
          </div>
        </div>
      </div>
    </el-dialog>
    <el-dialog
      @close="handleClick('cancel')"
      :title="dialogAdjustReduceData.title"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogAdjustReduceData.show"
      width="600px"
    >
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="formData.data"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :btnList="formData.btnList"
        label-width="80px"
      >
        <template v-slot:form-adjust>
          <div style="display: flex">
            <el-select v-model="formData.data.adjustType" placeholder="请选择方案" style="margin-right: 10px">
              <el-option label="按比例" value="0" />
              <el-option label="按金额" value="1" />
            </el-select>
            <el-select
              v-model="formData.data.increase"
              :disabled="!formData.data.adjustType"
              placeholder="请选择范围"
              style="margin-right: 10px"
            >
              <el-option label="上调" value="true" />
              <el-option label="下调" value="false" />
            </el-select>
            <el-input
              style="width: 200px"
              v-if="formData.data.adjustType === '0'"
              v-model="formData.data.adjustRatio"
              type="number"
              :disabled="!formData.data.adjustType || !formData.data.increase"
            >
              <i slot="suffix">%</i>
            </el-input>
            <el-input
              style="width: 200px"
              type="number"
              v-else
              v-model="formData.data.adjustAmount"
              :disabled="!formData.data.adjustType || !formData.data.increase"
            />
          </div>
        </template>
        <template v-slot:form-baseUnpaidAmount>
          <span style="color: #2d73da">{{ formData.data.baseUnpaidAmount }}</span> 元
        </template>
        <template v-slot:form-penalUnpaidAmount>
          <span style="color: #2d73da">{{ formData.data.penalUnpaidAmount }}</span> 元
        </template>
      </elm-form>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleClick('save')">确定</el-button>
        <el-button @click="handleClick('cancel')">取消</el-button>
      </span>
    </el-dialog>
  </div>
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
        dialogAdjustReduceData: {
          show: false,
          type: '',
          title: '',
          data: {},
        },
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
            label: '收费对象',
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
              return <div style="color: #F55023">{row.lineType === '基本费' ? row.baseUnpaidAmount : row.penalUnpaidAmount}</div>;
            },
          },
          {
            label: '操作',
            width: 80,
            fixed: 'right',
            render: (h, { row }) => {
              return (
                <div>
                  {row.lineType === '基本费' ? (
                    <el-button
                      type="text"
                      size="medium"
                      disabled={Number(row.baseUnpaidAmount) === 0}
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
                      disabled={!this.penalId}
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
        amountTotal: 0,
        multipleTable: [],
        formData: {
          ref: null,
          rules: {},
          data: {
            adjust: '_',
          },
          btnList: [],
          fieldList: [],
        },
        reduceFieldList: [
          {
            label: '违约金',
            value: 'penalUnpaidAmount',
            type: 'slot',
          },
          {
            label: '减免金额',
            value: 'deductionAmount',
            type: 'input',
            required: true,
            el: {
              type: 'number',
            },
          },
        ],
        adjustFieldList: [
          {
            label: '基本费',
            value: 'baseUnpaidAmount',
            type: 'slot',
          },
          {
            label: '调整金额',
            value: 'adjust',
            type: 'slot',
            required: true,
          },
          {
            label: '调整原因',
            value: 'adjustReason',
            type: 'input',
            required: true,
            el: {
              type: 'textarea',
            },
          },
        ],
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
      'dialogAdjustReduceData.show': {
        handler(val) {
          if (val) {
            this.formData.data = {
              ...this.formData.data,
              ...deepClone(this.dialogAdjustReduceData.data),
            };
            this.formData.fieldList = this.dialogAdjustReduceData.type === '基本费' ? this.adjustFieldList : this.reduceFieldList;
            this.formData.rules =
              this.dialogAdjustReduceData.type === '基本费'
                ? {
                    adjust: [
                      {
                        validator: (rule, value, callback) => {
                          if (!this.formData.data.adjustType) {
                            callback(new Error('请选择方案'));
                          } else if (!this.formData.data.increase) {
                            callback(new Error('请选择范围'));
                          } else if (
                            (this.formData.data.adjustType === '0' && !this.formData.data.adjustRatio) ||
                            (this.formData.data.adjustType === '1' && !this.formData.data.adjustAmount)
                          ) {
                            callback(new Error('请输入调整金额'));
                          } else if (this.formData.data.adjustType === '0' && this.formData.data.adjustRatio < 0) {
                            callback(new Error('比例必须大于0'));
                          } else if (
                            this.formData.data.adjustType === '0' &&
                            this.formData.data.increase === 'false' &&
                            this.formData.data.adjustRatio > 100
                          ) {
                            callback(new Error('下调幅度不能超过100%'));
                          } else if (this.formData.data.adjustType === '1' && this.formData.data.adjustAmount < 0) {
                            callback(new Error(`调整金额必须大于0`));
                          } else if (
                            this.formData.data.adjustType === '1' &&
                            this.formData.data.increase === 'false' &&
                            this.formData.data.adjustAmount > Number(this.formData.data.baseUnpaidAmount)
                          ) {
                            callback(new Error(`下调金额不能超过${this.formData.data.baseUnpaidAmount}`));
                          } else {
                            callback();
                          }
                        },
                        trigger: ['blur', 'change'],
                      },
                    ],
                  }
                : {
                    deductionAmount: [
                      {
                        validator: (rule, value, callback) => {
                          if (this.formData.data.deductionAmount < 0) {
                            callback(new Error(`减免金额必须大于0`));
                          } else if (this.formData.data.adjustAmount > Number(this.formData.data.penalUnpaidAmount)) {
                            callback(new Error(`下调金额不能超过${this.formData.data.penalUnpaidAmount}`));
                          } else {
                            callback();
                          }
                        },
                        trigger: ['blur', 'change'],
                      },
                    ],
                  };
          } else {
            this.formData.fieldList = [];
          }
        },
      },
    },
    methods: {
      async getTableList() {
        this.loading = true;
        const { data } = await Api.baseApi({ ...this.dialogData.data }, this.dialogData.type);
        // this.tableData = data ?? [];
        // this.dData = { ...this.dData, ...data };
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
            ...i,
            detailList,
          };
        });
        this.loading = false;
      },

      // 多选计算总额
      handleSelectionChange(rows) {
        this.multipleTable = rows;
        this.amountTotal = rows.reduce((pre, cur) => {
          return pre.plus(cur.unpaidAmount || 0);
        }, Big(0));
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
      // 调整与减免弹窗按钮
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                console.log(this.formData);
                await Api.baseApi(this.formData.data, this.dialogAdjustReduceData.type === '基本费' ? 'adjust' : 'reduction');
                this.getTableList();
                this.handleClick('cancel');
              }
            });
            break;
          case 'cancel':
            this.formData.ref.resetFields();
            this.$set(this.dialogAdjustReduceData, 'show', false);
            break;
          default:
            break;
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
