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
            max-height="550"
            class="dialogListFee-table-l"
            ref="singleTable"
            show-summary
            :summary-method="(param) => getSummaries(param, ['receivableAmount'])"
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
    <div style="text-align: center; margin: 15px 0 -15px 0" v-if="formData.data.contractStatus !== 'APPROVED'">
      <el-button type="primary" @click="feeSave" v-if="isShowSubmit">提交</el-button>
      <el-button @click="reset">重置调整金额</el-button>
    </div>
  </div>
</template>

<script lang="jsx">
  import { formatTime, numberToFixed, deepClone, getSummaries } from '@/utils/util';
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
            label: '计费对象',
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
            label: '合同租金',
            prop: 'price',
            showOverflowTooltip: true,
            minWidth: '100',
          },
          {
            label: '调整金额',
            prop: 'adjustAmount',
            showOverflowTooltip: true,
            minWidth: '100',
            render: (h, { $index, row, column }) => {
              return this.formData.data.contractStatus !== 'APPROVED' ? (
                <el-input-number
                  v-model={row[column.property]}
                  onBlur={() => {
                    const { lastActualTotalPrice } = this.cloneData[this.curRowIndex].contractPreviewLineList[$index];
                    this.$set(row, column.property, row[column.property] || 0);
                    this.$set(row, 'actualTotalPrice', this.Big(lastActualTotalPrice).add(row[column.property]).toNumber() || 0);
                    this.$set(row, 'actualshouldPay', this.Big(lastActualTotalPrice).add(row[column.property]).toNumber() || 0);

                    this.$set(
                      this.formData.data.previews[this.curRowIndex],
                      'receivableAmount',
                      this.formData.data.previews[this.curRowIndex].contractPreviewLineList
                        .reduce((pre, cur) => {
                          return this.Big(pre).add(cur.actualshouldPay);
                        }, this.Big(0))
                        .toNumber()
                    );
                  }}
                  controls={false}
                  clearable={true}
                  precision={2}
                  style={{ width: '100%' }}
                  min={this.Big(0).minus(row.lastActualTotalPrice).toNumber()}
                  max={100000000}
                />
              ) : (
                <span>{row[column.property]}</span>
              );
            },
          },
          {
            label: '实际租金',
            prop: 'actualTotalPrice',
            showOverflowTooltip: true,
            minWidth: '100',
            render: (h, { row, column }) => <span>{this.Big(row[column.property]).toFixed(2)}</span>,
          },
          {
            label: '实际应缴',
            prop: 'actualshouldPay',
            showOverflowTooltip: true,
            minWidth: '100',
            render: (h, { row, column }) => <span>{this.Big(row[column.property]).toFixed(2)}</span>,
          },
        ],
      };
    },
    computed: {
      isShowSubmit() {
        const { path, params } = this.$router.currentRoute;
        const btnArr =
          this.$store.state.menu?.buttonData?.[params?.id ? path.replace(`${params.id}`, ':id') : path]?.button || [];
        return btnArr.includes('SUBMIT');
      },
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
    },
    methods: {
      getSummaries,
      async feeSave() {
        const loading = this.$loading({
          lock: true,
          text: '正在提交中...',
          background: 'rgba(0, 0, 0, 0.5)',
        });
        try {
          await Api.baseApi(
            {
              checkResult: true,
              contract: {
                ...this.formData.data,
                items: this.formData.data.items.map((i) => ({
                  ...i,
                  price: i.feeType === 5 ? '' : i.price,
                })),
              },
            },
            'submit',
            { approveCode: 'CONTRACT_SUBMIT' }
          );
          this.$message.success('提交成功');
          try {
            const tagsVm = document.querySelector('.tags')?.__vue__;
            if (tagsVm) {
              const { path } = this.$route;
              tagsVm.tagsList = tagsVm.tagsList.filter((item) => !item.hash?.includes(`#${path}`) && item.path !== path);
            }
          } catch (error) {
            console.log(error);
          }
          this.$router.go(-1);
        } catch (error) {
          console.log(error);
        }
        loading.close();
      },
      reset() {
        this.$set(this.formData.data, 'previews', deepClone(this.cloneData));
        this.$refs.singleTable.setCurrentRow(this.formData.data.previews[this.curRowIndex]);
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
        .el-table__body-wrapper {
          height: 400px;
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
