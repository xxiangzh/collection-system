<template>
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
      v-loading="isLoading"
      max-height="610px"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common.js';
  import { fetch } from '../service/interactors.js';

  export default {
    name: 'PageTable',
    computed: {
      ...mapState({
        total: (state) => state.table.total,
        isLoading: (state) => state.common.isLoading,
        keywords: (state) => state.common.keywords,
      }),
      params: {
        get() {
          return this.$store.state.common.tableQuery;
        },
        set(value) {
          this.$store.commit(`common/${SET_QUERY}`, value);
        },
      },
      tableData: {
        get() {
          return this.$store.state.table.tableData;
        },
        set(v) {
          this.$store.commit('table/SET_TABLE_DATA', v);
        },
      },
    },
    data() {
      return {
        isLock: false,
        columns: [
          // {
          //   type: 'selection',
          //   width: 50,
          //   reserveSelection: true,
          // },
          {
            label: '计费对象',
            prop: 'chargeObjectName',
            minWidth: 100,
            showOverflowTooltip: true,
            render: (h, { row }) => <div class={row.receivableMissing ? 'waring-color' : ''}>{row.chargeObjectName}</div>,
          },
          {
            label: '客户名称',
            showOverflowTooltip: true,
            prop: 'customerName',
            render: (h, { row }) => {
              return (
                <el-popover placement="right" width="400" trigger="click" on-show={() => this.getCustomerDetail(row)}>
                  {row.show ? (
                    <el-table data={[row]} class="table">
                      <el-table-column property="customerName" label="客户名称"></el-table-column>
                      <el-table-column property="mobile" label="联系电话"></el-table-column>
                      <el-table-column property="wechatNo" label="微信号"></el-table-column>
                    </el-table>
                  ) : null}

                  <el-button slot="reference" type="text" style={{ color: '#5D5F64' }}>
                    {row.customerName}
                    {row.customerName ? <i name="text" class="el-icon-tickets el-icon--right"></i> : '-'}
                  </el-button>
                </el-popover>
              );
            },
          },
          {
            label: '应收总额',
            showOverflowTooltip: true,
            prop: 'totalPayableAmount',
            render: (h, { row }) => (
              // <el-button type="text" on-click={() => this.$emit('action', 'receivable-total', row)}>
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
              // <el-button type="text" on-click={() => this.$emit('action', 'receipts-total', row)}>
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
              <el-button type="text" on-click={() => this.$emit('action', 'advance-balance', row)}>
                {row.advanceBalanceAmount}
              </el-button>
            ),
          },
          // {
          //   label: '本月欠费',
          //   prop: 'currentMonthPendingAmount',
          //   showOverflowTooltip: true,
          //   render: (h, { row }) => (
          //     <span class="waring-color" on-click={() => this.$emit('action', 'arrearage-current', row)}>
          //       {row.currentMonthPendingAmount}
          //     </span>
          //   ),
          // },
          // {
          //   label: '往月欠费',
          //   prop: 'previousMonthPendingAmount',
          //   showOverflowTooltip: true,
          //   render: (h, { row }) => (
          //     <span class="waring-color" on-click={() => this.$emit('action', 'arrearage-previous', row)}>
          //       {row.previousMonthPendingAmount}
          //     </span>
          //   ),
          // },
          // {
          //   label: '违约金',
          //   prop: 'penaltyPendingAmount',
          //   showOverflowTooltip: true,
          //   render: (h, { row }) => (
          //     <span class="waring-color" on-click={() => this.$emit('action', 'liquidated', row)}>
          //       {row.penaltyPendingAmount}
          //     </span>
          //   ),
          // },
          {
            label: '未收合计',
            prop: 'totalPendingAmount',
            showOverflowTooltip: true,
            render: (h, { row }) => (
              // <span class="waring-color" on-click={() => this.$emit('action', 'uncollected', row)}>
              //   {row.totalPendingAmount}
              // </span>
              <span>{row.totalPendingAmount}</span>
            ),
          },
          {
            label: '操作',
            width: 320,
            fixed: 'right',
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
                    on-click={() => this.$emit('action', 'uncollected', row)}
                  >
                    收费
                  </el-button>
                  <el-button
                    type="text"
                    size="medium"
                    {...this.directives.advanceCollect}
                    on-click={() => this.$emit('action', 'advance', row)}
                  >
                    收预收款
                  </el-button>
                  <el-button
                    type="text"
                    size="medium"
                    {...this.directives.receivable}
                    on-click={() => this.$emit('action', 'generate-receivables', row)}
                  >
                    生成应收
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
    watch: {
      async tableData(val) {
        // 拿到列表数据之后去查询接口，获取每一行数据的状态
        if (val.length && (this.params.projectId || this.keywords.projectId) && this.isLock === false) {
          this.isLock = true;
          const arr = await fetch(
            {
              projectId: this.params.projectId || this.keywords.projectId,
              chargeRecObjects: this.tableData.map((item) => {
                return {
                  chargeObjectId: item.chargeObjectId,
                  chargeObjectType: item.chargeObjectType,
                  chargeObjectName: item.chargeObjectName,
                };
              }),
            },
            'missing'
          );
          const arrObj = new Map();
          arr.forEach((item) => {
            arrObj.set(`${item.chargeObjectId}${item.chargeObjectType}${item.chargeObjectName}`, item);
          });
          this.tableData = this.tableData.map((item) => {
            return {
              ...item,
              receivableMissing: arrObj.get(`${item.chargeObjectId}${item.chargeObjectType}${item.chargeObjectName}`)
                ?.receivableMissing,
            };
          });
          this.$nextTick(() => {
            this.isLock = false;
          });
        }
      },
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      // ...mapActions('statistics', ['getStatisticData']),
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
        this.$set(row, 'show', true);
      },
    },
  };
</script>

<style lang="scss"></style>
