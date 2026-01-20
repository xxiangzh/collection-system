<template>
  <div class="table" v-loading="isLoading">
    <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      <!-- 交易金额: <span>{{ statistData.tranAmount }}</span> ，手续费: <span>{{ statistData.orderFee }}</span> ，已认领金额:
      <span>{{ statistData.claimAmount }}</span> ，未认领金额:
      <span>{{ statistData.notClaimAmount }}</span> -->
      <div>
        <span>订单金额</span> = 交易金额 + 手续费/抹零， <span>实收/付金额</span> = 已认领交易金额 + 已认领手续费/抹零，
        <span>未认领交易金额</span> = 交易金额 - 已认领交易金额
      </div>
    </div>
    <elm-vxe-table
      ref="table"
      border
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      :max-height="tableHeight"
      @pageChange="getTableData"
      @selection-change="handleSelectionChange"
      show-summary
      :summary-method="getSummaries"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common';
  import { COLUMNS } from '../constant/columns';

  export default {
    name: 'PageTable',
    computed: {
      ...mapState({
        total: (state) => state.table.total,
        tableData: (state) => state.table.tableData,
        isLoading: (state) => state.common.isLoading,
        statistData: (state) => state.statistics.statistData,
      }),
      params: {
        get() {
          return this.$store.state.common.tableQuery;
        },
        set(value) {
          this.$store.commit(`common/${SET_QUERY}`, value);
        },
      },
      tableHeight() {
        return this.$store.state.table.isExpand ? '585px' : '633px';
      },
    },
    data() {
      return {
        columns: [
          ...COLUMNS,
          {
            label: '操作',
            width: 150,
            fixed: 'right',
            render: (h, { row }) => {
              const BTN_ARR = {
                paymentClaim: row.fundTranType === 'IN' && (
                  <el-button
                    type="text"
                    size="medium"
                    on-click={() => this.$emit('action', 'paymentClaim', row)}
                    disabled={!(row.claimState === 'NOT' || row.claimState === 'PART')}
                  >
                    缴费认领
                  </el-button>
                ),
                bxfkClaim: row.fundTranType === 'OUT' && (
                  <el-button
                    type="text"
                    size="medium"
                    on-click={() => this.$emit('action', 'bxfkClaim', row)}
                    disabled={!(row.claimState === 'NOT' || row.claimState === 'PART')}
                  >
                    付款认领
                  </el-button>
                ),
                // arrearageClaim: (
                //   <el-button
                //     type="text"
                //     size="medium"
                //     on-click={() => this.$emit('action', 'arrearageClaim', row)}
                //     disabled={!(row.claimState === 'NOT' || row.claimState === 'PART')}
                //   >
                //     欠费认领
                //   </el-button>
                // ),
                // advanceCollect: (
                //   <el-button
                //     type="text"
                //     size="medium"
                //     on-click={() => this.$emit('action', 'audit', row)}
                //     disabled={!(row.claimState === 'NOT' || row.claimState === 'PART')}
                //   >
                //     预收
                //   </el-button>
                // ),
                detail: (
                  <el-button
                    type="text"
                    size="medium"
                    on-click={() => this.$emit('action', 'detail', row)}
                    // disabled={!(row.claimState === 'PART' || row.claimState === 'ALL')}
                    // disabled={row.fundTranType !== 'IN'}
                  >
                    认领明细
                  </el-button>
                ),
              };
              const SHOW_BTN_ARR = this.getPermissionBtn(Object.keys(BTN_ARR).filter((i) => BTN_ARR[i]));
              return this.TableHandleMore(h, BTN_ARR, SHOW_BTN_ARR);
            },
          },
        ],
      };
    },
    watch: {
      tableData: {
        handler() {
          this.handleSelectionChange([]);
        },
      },
      statistData: {
        handler() {
          this.$refs.table?.$refs.elmTable?.updateFooter();
        },
      },
    },
    created() {
      this.getSummaries = this.getSummaries.bind(this);
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      handleSelectionChange(rows) {
        this.$emit('action', 'checked', rows);
      },
      getSummaries(param) {
        const { columns } = param;
        const sums = [];
        columns.forEach((column, index) => {
          if (index === 1) {
            sums[index] = '所有页总计';
            return;
          }
          if (
            ['orderAmount', 'allocAmount', 'orderFee', 'serialAmount', 'claimAmount', 'serialFee', 'notClaimAmount'].includes(
              column.property
            )
          ) {
            sums[index] = this.statistData[column.property];
          }
        });

        return sums;
      },
    },
  };
</script>
<style lang="scss" scoped>
  .sub-descript {
    display: flex;
    align-items: center;
    gap: 8px;
    span {
      font-weight: 600;
    }
  }
  ::v-deep .highlight-header {
    background: #2d73da26;
  }
</style>
