<template>
  <div class="table receivable-basic">
    <elm-table
      border
      @pageChange="getTableData"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      row-key="id"
      @selection-change="handleSelectionChange"
      v-loading="isLoading"
      max-height="640px"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common.js';
  import ElmBadge from '@/components/Elm-badge/index.vue';

  export default {
    name: 'PageTable',
    computed: {
      ...mapState({
        total: (state) => state.table.total,
        tableData: (state) => state.table.tableData,
        statistData: (state) => ({
          arrearsAmount: state.statistics.statistData?.arrearsAmount || 0,
        }),
        isLoading: (state) => state.common.isLoading,
      }),
      params: {
        get() {
          return this.$store.state.common.tableQuery;
        },
        set(value) {
          this.$store.commit(`common/${SET_QUERY}`, value);
        },
      },
    },
    data() {
      return {
        columns: [
          // {
          //   type: 'selection',
          //   width: 50,
          //   reserveSelection: true,
          // },
          {
            label: '合同编号',
            prop: 'contractNo',
            width: 200,
            showOverflowTooltip: true,
            render: (h, { row, column }) => (
              <el-button
                type="text"
                size="medium"
                on-click={() => {
                  this.$router.push({
                    path: `/contract/check/detail/detail/${row.contractId}`,
                    query: {
                      checkStatus: 'RECHECK_APPROVED',
                    },
                  });
                }}
              >
                {row[column.property]}
              </el-button>
            ),
          },
          // {
          //   label: '收费对象',
          //   prop: 'chargeObjectName',
          //   minWidth: 100,
          //   showOverflowTooltip: true,
          // },
          {
            label: '客户名称',
            showOverflowTooltip: true,
            prop: 'renterName',
            render: (h, { row }) => {
              return (
                <el-popover placement="right" width="400" trigger="click">
                  <el-table data={[row]} class="table">
                    <el-table-column property="renterMobile" label="联系电话" />
                    <el-table-column property="address" label="联系地址" />
                  </el-table>
                  <el-button slot="reference" type="text" style={{ color: '#5D5F64' }}>
                    {row.renterName}
                    {row.renterName ? <i name="text" class="el-icon-tickets el-icon--right"></i> : '-'}
                  </el-button>
                </el-popover>
              );
            },
          },
          {
            label: '合同状态',
            prop: 'contractStatusText',
            // width: 100,
            showOverflowTooltip: true,
            render: (h, { row }) => {
              switch (row.contractStatus) {
                case 'NEW':
                  row.cStatus = '';
                  break;
                case 'RENEW':
                  row.cStatus = 'success';
                  break;
                case 'MODIFIED':
                  row.cStatus = 'warning';
                  break;
                case 'TERMINATED':
                  row.cStatus = 'error';
                  break;
                default:
                  break;
              }
              return <ElmBadge status={row.cStatus} text={row.contractStatusText} />;
            },
          },
          // {
          //   label: '合同总额',
          //   prop: 'contractAmount',
          //   showOverflowTooltip: true,
          //   render: (h, { row }) => (
          //     <el-button
          //       class={Number(row.contractAmount) === 0 ? 'normal-color' : ''}
          //       type="text"
          //       on-click={() => this.$emit('action', 'contractAmount', { ...row, title: '合同总额' })}
          //     >
          //       {row.contractAmount}
          //     </el-button>
          //   ),
          // },
          {
            label: '应收总额',
            prop: 'totalPayableAmount',
            showOverflowTooltip: true,
            render: (h, { row }) => (
              // <el-button
              //   class={Number(row.totalPayableAmount) === 0 ? 'normal-color' : ''}
              //   type="text"
              //   on-click={() => this.$emit('action', 'totalPayableAmount', { ...row, title: '应收总额' })}
              // >
              //   {row.totalPayableAmount}
              // </el-button>
              <span>{row.totalPayableAmount}</span>
            ),
          },
          {
            label: '实收总额',
            prop: 'totalPaidAmount',
            showOverflowTooltip: true,
            render: (h, { row }) => (
              // <el-button
              //   class={Number(row.totalPaidAmount) === 0 ? 'normal-color' : ''}
              //   type="text"
              //   on-click={() => this.$emit('action', 'totalPaidAmount', { ...row, title: '实收总额' })}
              // >
              //   {row.totalPaidAmount}
              // </el-button>
              <span>{row.totalPaidAmount}</span>
            ),
          },
          {
            label: '预收余额',
            prop: 'advanceBalanceAmount',
            showOverflowTooltip: true,
            render: (h, { row }) => (
              <el-button
                class={Number(row.advanceBalanceAmount) === 0 ? 'normal-color' : ''}
                type="text"
                on-click={() => this.$emit('action', 'advanceBalance', row)}
              >
                {row.advanceBalanceAmount}
              </el-button>
            ),
          },
          /*  {
              label: '本月应收',
              prop: 'currentMonthReceiveAmount',
              width: 100,
              showOverflowTooltip: true,
            },
            {
              label: '本月欠费',
              prop: 'currentMonthOwingAmount',
              showOverflowTooltip: true,
              render: (h, { row }) => (
                <span
                  class={Number(row.currentMonthOwingAmount) !== 0 ? 'waringColor' : 'normal-color'}
                  // on-click={() => this.$emit('action', 'currentMonthOwingAmount', { ...row, title: '本月欠费' })}
                >
                  {row.currentMonthOwingAmount}
                </span>
              ),
            },
            {
              label: '往月欠费',
              prop: 'pastOwingAmount',
              showOverflowTooltip: true,
              render: (h, { row }) => (
                <span
                  class={Number(row.pastOwingAmount) !== 0 ? 'waringColor' : 'normal-color'}
                  // on-click={() => this.$emit('action', 'pastOwingAmount', { ...row, title: '往月欠费' })}
                >
                  {row.pastOwingAmount}
                </span>
              ),
            },
            {
              label: '违约金',
              prop: 'totalPenaltyAmount',
              showOverflowTooltip: true,
              render: (h, { row }) => (
                <span
                  class={Number(row.totalPenaltyAmount) !== 0 ? 'waringColor' : 'normal-color'}
                  // on-click={() => this.$emit('action', 'totalPenaltyAmount', row)}
                >
                  {row.totalPenaltyAmount}
                </span>
              ),
            }, */
          {
            label: '未收合计',
            prop: 'totalPendingAmount',
            showOverflowTooltip: true,
            render: (h, { row }) => (
              <span
                class={Number(row.totalPendingAmount) !== 0 ? 'waringColor' : 'normal-color'}
                // on-click={() => this.$emit('action', 'uncollected', row)}
              >
                {row.totalPendingAmount}
              </span>
            ),
          },
          {
            label: '操作',
            width: 120,
            fixed: 'right',
            render: (h, { row }) => {
              return (
                <div>
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'detail', row)}>
                    收费
                  </el-button>
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'advancePay', row)}>
                    收预收款
                  </el-button>
                </div>
              );
            },
          },
        ],
      };
    },

    methods: {
      ...mapActions('table', ['getTableData']),
      handleSelectionChange(selection) {
        console.log(selection);
        // if (selection.length === 0) {
        //   return ;
        // }
      },
    },
  };
</script>

<style scoped>
  ::v-deep .normal-color {
    color: #606266;
  }
  ::v-deep .waringColor {
    color: #f55023;
  }
</style>
