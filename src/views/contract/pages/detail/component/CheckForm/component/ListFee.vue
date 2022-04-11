<template>
  <div>
    <el-form ref="formData" :model="formData">
      <el-row class="dialogListFee-table">
        <el-col :span="10">
          <elm-table
            :columns="columns"
            :data="formData.data.previews"
            highlight-current-row
            :showPagination="false"
            @current-change="
              (v) => (curRowIndex = formData.data.previews.findIndex((i) => v.contractPreviewId === i.contractPreviewId))
            "
            height="550"
            class="dialogListFee-table-l"
            ref="singleTable"
          />
        </el-col>
        <el-col :span="14">
          <elm-table
            :columns="columnsDetail"
            :data="formData.data.previews && formData.data.previews[curRowIndex].contractPreviewLineList"
            :highlight-current-row="false"
            :showPagination="false"
            max-height="500"
            class="dialogListFee-table-r"
            cell-class-name="noMarginBottom"
          />
        </el-col>
      </el-row>
    </el-form>
    <div style="text-align: center; margin: 15px 0 -15px 0">
      <el-button type="primary" @click="feeSave">保存</el-button>
      <el-button @click="reset">重置</el-button>
    </div>
  </div>
</template>

<script lang="jsx">
  import { formatTime, numberToFixed, deepClone, formatDecimal, debounce } from '@/utils/util';
  import { isNum } from '@/utils/validate';
  import Api from '../service/api';

  export default {
    // 费用清单
    props: {
      formData: {
        default: {},
      },
    },
    data() {
      return {
        curRowIndex: 0,
        curRowDetailIndex: null,
        isInput: false,
        cloneData: [],
        columns: [
          {
            label: '期号',
            prop: 'issueNo',
            width: 100,
            showOverflowTooltip: true,
            flxed: 'left',
          },
          {
            label: '起始日期',
            prop: 'startDate',
            showOverflowTooltip: true,
            render: (h, { row, column }) => <div>{formatTime(row[column.property], '{y}-{m}-{d}')}</div>,
          },
          {
            label: '结束日期',
            prop: 'endDate',
            showOverflowTooltip: true,
            render: (h, { row, column }) => <div>{formatTime(row[column.property], '{y}-{m}-{d}')}</div>,
          },
          {
            label: '应缴金额',
            prop: 'receivableAmount',
            showOverflowTooltip: true,
            render: (h, { row, column }) => <div>{numberToFixed(row[column.property], 2)}</div>,
          },
          // {
          //   label: '已缴金额',
          //   prop: 'paidAmount',
          //   showOverflowTooltip: true,
          //   render: (h, { row, column }) => <div>{numberToFixed(row[column.property], 2)}</div>,
          // },
          {
            label: '缴费日期',
            prop: 'payDate',
            showOverflowTooltip: true,
            width: 120,
            render: (h, { row }) => {
              let text = '';
              switch (row.status) {
                case 0:
                  text = '未到生成应收日';
                  break;
                case 1:
                  text = '未缴费';
                  break;
                case 2:
                  text = row.payDate;
                  break;
                case 3:
                  text = '未缴清';
                  break;
                default:
                  break;
              }
              return <div>{text}</div>;
            },
          },
        ],
        columnsDetail: [
          {
            label: '收费对象',
            prop: 'chargeObjectName',
            showOverflowTooltip: true,
            minWidth: '100',
          },
          {
            label: '收费项',
            prop: 'productName',
            showOverflowTooltip: true,
            minWidth: '100',
          },
          {
            label: '计价方式',
            prop: 'feeTypeText',
            showOverflowTooltip: true,
            minWidth: '100',
          },
          {
            label: '单价(元)',
            prop: 'price',
            showOverflowTooltip: true,
            minWidth: '100',
            render: (h, { row, column }) => {
              return <div>{row.feeType === 1 ? '-' : row[column.property]}</div>;
            },
          },
          {
            label: '用量/面积(m²)',
            prop: 'usageOrArea',
            showOverflowTooltip: true,
            minWidth: '100',
            render: (h, { $index, row, column }) => {
              return row.feeType === 3 ? (
                <el-form-item prop={column.property}>
                  <el-input
                    disabled={this.formData.data.previews[this.curRowIndex].status !== 0}
                    value={row[column.property]}
                    onInput={(val) => {
                      if ((val !== '-' && isNum(val) && parseFloat(val) < 100000000) || val === '') {
                        this.$set(row, column.property, formatDecimal(val, 2, '+'));
                        this.isInput = !this.isInput;
                      }
                    }}
                    onFocus={() => {
                      this.curRowDetailIndex = $index;
                    }}
                    onBlur={(e) => {
                      e.target.value === '' && this.$set(row, column.property, 0);
                      this.curRowDetailIndex = null;
                    }}
                  />
                </el-form-item>
              ) : (
                <div>{row.feeType === 1 ? '-' : row[column.property]}</div>
              );
            },
          },
          {
            label: '金额',
            prop: 'totalPrice',
            showOverflowTooltip: true,
            minWidth: '100',
          },
        ],
      };
    },
    watch: {
      'formData.data.previews': {
        handler(val) {
          // 初始化
          if (this.cloneData.length === 0) {
            this.cloneData = deepClone(val);
            this.$refs.singleTable.setCurrentRow(val[this.curRowIndex]);
          }
        },
      },

      isInput: {
        // el-input的input事件无法加防抖，只能进行监控
        handler: debounce(async function () {
          this.calFeePrice(
            this.formData.data.previews[this.curRowIndex].contractPreviewLineList[this.curRowDetailIndex],
            this.curRowDetailIndex
          );
        }, 150),
      },
    },
    methods: {
      async feeSave() {
        try {
          await Api.baseApi(this.formData.data.previews, 'feeUpdate');
          this.$message.success('保存成功');
        } catch (error) {
          console.log(error);
        }
      },
      reset() {
        this.$set(this.formData.data, 'previews', deepClone(this.cloneData));
        this.$refs.singleTable.setCurrentRow(this.formData.data.previews[this.curRowIndex]);
      },
      async calFeePrice(row, index) {
        const { feeType, price, usageOrArea, contractPreviewLineId } = row;
        if (feeType && price && usageOrArea) {
          const { data } = await Api.baseApi(
            {
              feeType,
              price,
              usageOrArea,
              contractPreviewLineId,
            },
            'calFeePrice'
          );
          this.$set(
            this.formData.data.previews[this.curRowIndex].contractPreviewLineList[index],
            'totalPrice',
            numberToFixed(data, 2)
          );
        } else {
          this.$set(this.formData.data.previews[this.curRowIndex].contractPreviewLineList[index], 'totalPrice', '0.00');
        }
        this.$set(
          this.formData.data.previews[this.curRowIndex],
          'receivableAmount',
          this.formData.data.previews[this.curRowIndex].contractPreviewLineList.reduce((pre, cur) => {
            return pre.plus(Number(cur.totalPrice) || 0);
          }, this.Big(0))
        );
      },
    },
  };
</script>

<style lang="scss" scoped>
  ::v-deep .dialogListFee {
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
  }
  ::v-deep .noMarginBottom .cell {
    .el-form-item {
      margin-bottom: 0;
    }
  }
</style>
