<template>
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
    v-loading="isLoading"
    max-height="680"
  />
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
          {
            label: '合同名称',
            prop: 'contractName',
            width: 200,
            showOverflowTooltip: true,
            render: (h, { row, column }) => (
              <el-button
                type="text"
                size="medium"
                on-click={() => {
                  this.$router.push({
                    path: `/contract/${row.contractType.toLocaleLowerCase()}/detail/detail/${row.contractId}`,
                  });
                }}
              >
                {row[column.property]}
              </el-button>
            ),
          },
          {
            label: '合同编号',
            prop: 'contractNo',
            showOverflowTooltip: true,
            width: 200,
          },
          {
            label: '客户名称',
            showOverflowTooltip: true,
            prop: 'renterName',
            render: (h, { row }) => {
              return (
                <el-popover placement="right" width="400" trigger="click">
                  <el-table data={[row]}>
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
          {
            label: '应收总额',
            prop: 'totalPayableAmount',
            showOverflowTooltip: true,
          },
          {
            label: '实收总额',
            prop: 'totalPaidAmount',
            showOverflowTooltip: true,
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
          {
            label: '未收合计',
            prop: 'totalPendingAmount',
            showOverflowTooltip: true,
            render: (h, { row }) => (
              <span class={Number(row.totalPendingAmount) !== 0 ? 'waring-color' : 'normal-color'}>{row.totalPendingAmount}</span>
            ),
          },
          {
            label: '操作',
            width: 220,
            render: (h, { row }) => {
              return (
                <div>
                  <el-button
                    type="text"
                    size="medium"
                    {...this.directives.notice}
                    on-click={() => this.$emit('action', 'notice', row)}
                  >
                    通知单
                  </el-button>
                  <el-button
                    type="text"
                    size="medium"
                    {...this.directives.collection}
                    on-click={() => this.$emit('action', 'multiDetail', row)}
                  >
                    收费
                  </el-button>
                  <el-button
                    type="text"
                    size="medium"
                    {...this.directives.advanceCollect}
                    on-click={() => this.$emit('action', 'advancePay', row)}
                  >
                    收预收款
                  </el-button>
                  <el-button
                    type="text"
                    size="medium"
                    {...this.directives.basicRecoil}
                    on-click={() => this.$emit('action', 'recoil', row)}
                  >
                    反冲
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
    },
  };
</script>
