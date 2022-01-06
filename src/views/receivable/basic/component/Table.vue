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
        columns: [
          {
            type: 'selection',
            width: 50,
            reserveSelection: true,
          },
          {
            label: '收费对象',
            prop: 'chargeObjectName',
            minWidth: 100,
            showOverflowTooltip: true,
          },
          {
            label: '客户名称',
            prop: 'customerName',
            showOverflowTooltip: true,
            minWidth: 100,
          },
          {
            label: '联系电话',
            prop: 'customerMobile',
            minWidth: 100,
            showOverflowTooltip: true,
            render: (h, { row }) => <span>{row.customerMobile || '-'}</span>,
          },
          {
            label: '微信号',
            prop: 'customerWeChat',
            minWidth: 100,
            showOverflowTooltip: true,
            render: (h, { row }) => <span>{row.customerWeChat || '-'}</span>,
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
            label: '基本欠费',
            prop: 'productPendingAmount',
            minWidth: 100,
            showOverflowTooltip: true,
          },
          {
            label: '违约金',
            prop: 'penaltyPendingAmount',
            minWidth: 100,
            showOverflowTooltip: true,
          },
          {
            label: '欠费合计',
            prop: 'totalPendingAmount',
            minWidth: 100,
            showOverflowTooltip: true,
          },
          {
            label: '操作',
            width: 180,
            fixed: 'right',
            render: (h, { row }) => {
              return (
                <div>
                  <el-button
                    type="text"
                    size="medium"
                    disabled={row.totalPendingAmount === 0}
                    on-click={() => this.$emit('action', 'detail', row)}
                  >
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
        totalSummary: {
          amount: 900,
        },
      };
    },

    methods: {
      ...mapActions('table', ['getTableData']),
      ...mapActions('statistics', ['getStatisticData']),
      ...mapActions('selects', ['getSelectData']),
      getTableList() {
        this.getTableData();
      },
      handleCommand({ row, clickKey }) {
        this.$emit('action', clickKey, row);
      },
      async getCustomerDetail(row) {
        const data = await this.getSelectData({
          apiName: 'customerDetail',
          format: false,
          params: { id: row.customerId, type: row.customerType },
        });
        this.$set(row, 'mobile', data.mobile);
        this.$set(row, 'wechatNo', data.wechatNo);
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
