<template>
  <!-- :summary-method="getSummaries" -->
  <!-- show-summary -->
  <div class="table receivable-basic">
    <elm-table
      border
      @pageChange="getTableList"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      row-key="id"
      @selection-change="handleSelectionChange"
      v-loading="isLoading"
      max-height="630px"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common.js';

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
        // tableData: [{ amount: 10 }, { amount: 2 }],
        columns: [
          {
            type: 'selection',
            width: 50,
            reserveSelection: true,
          },
          {
            label: '收费对象',
            prop: 'buildFloorRoom',
            minWidth: 100,
            showOverflowTooltip: true,
          },
          {
            label: '业主名称',
            showOverflowTooltip: true,
            minWidth: 130,
            prop: 'ownerName',
            render: (h, { row }) => {
              return (
                <el-popover placement="right" width="400" trigger="hover">
                  <el-table data={[row]} class="table">
                    <el-table-column property="ownerName" label="业主名称"></el-table-column>
                    <el-table-column property="ownerMobile" label="联系电话"></el-table-column>
                    <el-table-column property="ownerWeChatNo" label="微信号"></el-table-column>
                  </el-table>
                  <el-button slot="reference" type="text" style={{ color: '#5D5F64' }}>
                    {row.ownerName}
                    {row.ownerName ? <i name="text" class="el-icon-tickets el-icon--right"></i> : '-'}
                  </el-button>
                </el-popover>
              );
            },
          },
          {
            label: '应收总额',
            showOverflowTooltip: true,
            prop: 'receiveAmount',
            render: (h, { row }) =>
              row.receiveAmount !== 0 ? (
                <el-button type="text" on-click={() => this.$emit('action', 'receivable-total', row)}>
                  {row.receiveAmount}
                </el-button>
              ) : (
                <span>{row.receiveAmount}</span>
              ),
          },
          {
            label: '实收总额',
            prop: 'chargeAmount',
            showOverflowTooltip: true,
            render: (h, { row }) =>
              row.chargeAmount !== 0 ? (
                <el-button type="text" on-click={() => this.$emit('action', 'receipts-total', row)}>
                  {row.chargeAmount}
                </el-button>
              ) : (
                <span>{row.chargeAmount}</span>
              ),
          },
          {
            label: '预收余额',
            prop: 'advanceBalanceAmount',
            showOverflowTooltip: true,
            render: (h, { row }) =>
              row.advanceBalanceAmount !== 0 ? (
                <el-button type="text" on-click={() => this.$emit('action', 'advance-balance', row)}>
                  {row.advanceBalanceAmount}
                </el-button>
              ) : (
                <span>{row.advanceBalanceAmount}</span>
              ),
          },
          {
            label: '本月欠费',
            prop: 'currentMonthOwingAmount',
            showOverflowTooltip: true,
            render: (h, { row }) =>
              row.currentMonthOwingAmount !== 0 ? (
                <span class="waring-color" on-click={() => this.$emit('action', 'arrearage-current', row)}>
                  {row.currentMonthOwingAmount}
                </span>
              ) : (
                <span>{row.currentMonthOwingAmount}</span>
              ),
          },
          {
            label: '往月欠费',
            prop: 'pastOwingAmount',
            showOverflowTooltip: true,
            render: (h, { row }) =>
              row.pastOwingAmount !== 0 ? (
                <span class="waring-color" on-click={() => this.$emit('action', 'arrearage-previous', row)}>
                  {row.pastOwingAmount}
                </span>
              ) : (
                <span>{row.pastOwingAmount}</span>
              ),
          },
          {
            label: '违约金',
            prop: 'totalPenaltyAmount',
            showOverflowTooltip: true,
            render: (h, { row }) =>
              row.totalPenaltyAmount !== 0 ? (
                <span class="waring-color" on-click={() => this.$emit('action', 'liquidated', row)}>
                  {row.totalPenaltyAmount}
                </span>
              ) : (
                <span>{row.totalPenaltyAmount}</span>
              ),
          },
          {
            label: '未收合计',
            prop: 'totalOwingAmount',
            showOverflowTooltip: true,
            render: (h, { row }) =>
              row.totalOwingAmount !== 0 ? (
                <span class="waring-color" on-click={() => this.$emit('action', 'uncollected', row)}>
                  {row.totalOwingAmount}
                </span>
              ) : (
                <span>{row.totalOwingAmount}</span>
              ),
          },
          {
            label: '操作',
            width: 170,
            fixed: 'right',
            render: (h, { row }) => {
              return (
                <div>
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'detail', row)}>
                    欠费明细
                  </el-button>
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'advance', row)}>
                    收预收款
                  </el-button>
                </div>
              );
            },
          },
        ],
        // <el-button type="text" size="medium" on-click={() => this.$emit('action', 'print', row)}>
        //   打印通知单
        // </el-button>
        // <el-dropdown on-command={this.handleCommand}>
        //   <el-button type="text" size="medium" class="el-dropdown-link ml-10">
        //     更多<i class="el-icon-arrow-down el-icon--right"></i>
        //   </el-button>
        //   <el-dropdown-menu slot="dropdown">
        //     <el-dropdown-item command={{ row, clickKey: 'wxPush' }}>公众号推送</el-dropdown-item>
        //     <el-dropdown-item command={{ row, clickKey: 'smsPush' }}>短信推送</el-dropdown-item>
        //     <el-dropdown-item command={{ row, clickKey: 'advance' }}>收预收款</el-dropdown-item>
        //   </el-dropdown-menu>
        // </el-dropdown>
        totalSummary: {
          amount: 900,
        },
      };
    },

    methods: {
      ...mapActions('table', ['getTableData']),
      ...mapActions('statistics', ['getStatisticData']),
      getTableList() {
        this.getTableData();
      },
      handleCommand({ row, clickKey }) {
        this.$emit('action', clickKey, row);
      },
      // handleCellClick(row, column) {
      //   this.$emit('cell-click', row, column);
      // },
      handleSelectionChange(selection) {
        if (selection.length === 0) {
          return;
        }
        this.totalSummary = { amount: 600 };
        this.getSummaries({ columns: this.columns });
      },
      getSummaries(params) {
        const { columns } = params;
        const sums = [];
        columns.forEach((column) => {
          if (this.totalSummary[column.property]) {
            sums.push(this.totalSummary[column.property]);
          } else {
            sums.push('-');
          }
        });
        sums[0] = '';
        sums[1] = '总计';
        return sums;
      },
    },
  };
</script>

<style lang="scss"></style>
