<template>
  <div style="padding: 10px; height: 550px; background: #f9f9f9; border: 1px solid #eeeeee">
    <elm-table
      border
      :columns="columnsDetailList"
      :data="tableData"
      :highlight-current-row="false"
      :showPagination="false"
      max-height="520"
      v-loading="loading"
      :span-method="rowMerge"
    />
  </div>
</template>

<script lang="jsx">
  import { columnsDetail } from './columns.jsx';

  export default {
    name: 'LinkageTable',
    props: {
      tableData: {
        type: Array,
        default: () => [],
      },
      loading: {
        type: Boolean,
        default: false,
      },
      hideOperate: {
        type: Boolean,
        default: false,
      },
      columnsDetail: {
        type: Array,
        default: () => [],
      },
    },
    computed: {
      columnsDetailList() {
        const store = this.$store.state.menu?.buttonData || [];
        const btnCode = store[this.$router.currentRoute.path]?.button || [];
        console.log(this.columnsDetail);
        const cList = this.columnsDetail.length > 0 ? this.columnsDetail : columnsDetail;
        return this.hideOperate
          ? cList
          : [
              ...cList,
              {
                label: '操作',
                showOverflowTooltip: true,
                width: 70,
                render: (h, { row }) => (
                  <div>
                    {row.lineType === '基本费' ? (
                      <el-button
                        type="text"
                        disabled={Boolean(
                          row.productPayingAmount / 1 ||
                            !(row.productPendingAmount / 1) ||
                            (!btnCode.includes('IS_ADJUST') && !row.isAdjust)
                        )}
                        onClick={() => this.$emit('action', 'adjust', row)}
                      >
                        调整
                      </el-button>
                    ) : (
                      <el-button
                        type="text"
                        disabled={Boolean(row.penalPayingAmount / 1 || !(row.penalPendingAmount / 1))}
                        onClick={() => this.$emit('action', 'liquidated', row)}
                      >
                        减免
                      </el-button>
                    )}
                  </div>
                ),
              },
            ];
      },
    },
    methods: {
      rowMerge({ rowIndex, columnIndex, row }) {
        if (this.isExistPenal(row) && this.columnsDetailList[columnIndex]?.merge) {
          if (rowIndex % 2 === 0) {
            return {
              rowspan: 2,
              colspan: 1,
            };
          } else {
            return {
              rowspan: 0,
              colspan: 0,
            };
          }
        } else if (!this.isExistPenal(row) && row.lineType === '基本费') {
          return {
            rowspan: 2,
            colspan: 1,
          };
        } else if (!this.isExistPenal(row) && row.lineType === '违约金') {
          return {
            rowspan: 0,
            colspan: 0,
          };
        }
      },

      // 判断是否有违约金，用于隐藏违约金行
      isExistPenal(row) {
        // 利用表格中的五个字段+违约金支付中字段是否为0，判断是否有违约金
        const arr = [
          Number(row.penalPayableAmount),
          Number(row.penalDeductionAmount),
          Number(row.penalPaidAmount),
          Number(row.penalPendingAmount),
          Number(row.penalPayingAmount),
        ];
        return arr.some((item) => item !== 0);
      },
    },
  };
</script>

<style lang="scss" scoped>
  .red {
    color: red;
  }
</style>
