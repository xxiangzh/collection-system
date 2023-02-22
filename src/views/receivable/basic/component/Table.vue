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
      max-height="633"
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
          {
            label: '计费对象',
            prop: 'chargeObjectName',
            minWidth: 100,
            showOverflowTooltip: true,
            render: (h, { row }) => <div class={row.receivableMissing ? 'waring-color' : ''}>{row.chargeObjectName}</div>,
          },
          {
            label: '业主名称',
            prop: 'ownerName',
            minWidth: 100,
            showOverflowTooltip: true,
          },
          {
            label: '客户名称',
            showOverflowTooltip: true,
            prop: 'customerName',
            render: (h, { row }) => {
              return (
                <el-popover placement="right" width="400" trigger="click" on-show={() => this.getCustomerDetail(row)}>
                  {row.show ? (
                    <el-table data={row.table} class="table" max-height="300">
                      <el-table-column property="name" label="客户名称"></el-table-column>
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
              <el-button type="text" on-click={() => this.$emit('action', 'advance-balance', row)}>
                {row.advanceBalanceAmount}
              </el-button>
            ),
          },
          {
            label: '未收合计',
            prop: 'totalPendingAmount',
            showOverflowTooltip: true,
            render: (h, { row }) => (
              <span class={Number(row.totalPendingAmount) !== 0 ? 'waringColor' : ''}>{row.totalPendingAmount}</span>
            ),
          },
          {
            label: '操作',
            width: 230,
            fixed: 'right',
            render: (h, { row }) => {
              const BTN_ARR = {
                notice: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'notice', row)}>
                    通知单
                  </el-button>
                ),
                collection: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'basicDetail', row)}>
                    收费
                  </el-button>
                ),
                advanceCollect: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'advance', row)}>
                    收预收款
                  </el-button>
                ),
                receivable: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'generate-receivables', row)}>
                    生成不整月应收
                  </el-button>
                ),
                replenishRec: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'replenish', row)}>
                    补生成应收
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
      ...mapActions('selects', ['getSelectData']),
      getTableList() {
        this.getTableData();
      },
      handleCommand({ row, clickKey }) {
        this.$emit('action', clickKey, row);
      },
      async getCustomerDetail(row) {
        const data = await this.getSelectData({
          apiName: 'getCustomerDetails',
          format: false,
          params: {
            chargeObjectId: row.chargeObjectId,
            chargeObjectType: row.chargeObjectType,
            customerId: row.customerId,
            customerType: row.customerType,
            projectId: this.params.projectId || this.keywords.projectId,
          },
        });
        this.$set(row, 'table', [data] ?? []);
        this.$set(row, 'show', true);
      },
    },
  };
</script>

<style scoped>
  ::v-deep .waringColor {
    color: #f55023;
  }
</style>
