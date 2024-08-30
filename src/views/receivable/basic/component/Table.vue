<template>
  <div class="table receivable-basic">
    <elm-vxe-table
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
      :row-class-name="rowClassName"
      @row-click="rowClick"
      @sort-change="sortChange"
      :scrollY="{ enabled: false }"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common.js';
  import { customerStatusList } from '@/enums/commonEnum';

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
          return this.$store.state.table.tableData.map((i) => ({ ...i, table: [] }));
        },
        set(v) {
          this.$store.commit('table/SET_TABLE_DATA', v);
        },
      },
    },
    watch: {
      tableData() {
        this.currentRow = null;
      },
    },
    data() {
      return {
        columns: [
          {
            label: '计费对象',
            prop: 'chargeObjectName',
            sortable: 'custom',
            showOverflowTooltip: true,
            render: (h, { row }) => <span class={row.receivableMissing ? 'waring-color' : ''}>{row.chargeObjectName}</span>,
          },
          {
            label: '公区',
            prop: 'publicArea',
            showOverflowTooltip: true,
          },
          {
            label: '楼栋单元',
            prop: 'buildingName',
            sortable: 'custom',
            showOverflowTooltip: true,
          },
          {
            label: '门牌号',
            prop: 'streetNo',
            showOverflowTooltip: true,
          },
          {
            label: '车场',
            prop: 'parkName',
            showOverflowTooltip: true,
          },
          {
            label: '车位',
            prop: 'parkLot',
            showOverflowTooltip: true,
          },
          {
            label: '客户名称',
            prop: 'customerName',
            showOverflowTooltip: false,
            render: (h, { row }) => {
              return (
                <el-popover
                  placement="right"
                  width="400"
                  trigger="hover"
                  open-delay={400}
                  on-show={() => this.getCustomerDetail(row)}
                >
                  <el-table data={row.table} class="table" max-height="300">
                    <el-table-column property="name" label="客户名称"></el-table-column>
                    <el-table-column property="mobile" label="联系电话"></el-table-column>
                    <el-table-column property="wechatNo" label="微信号"></el-table-column>
                  </el-table>

                  <span slot="reference">
                    {row.customerName}
                    {row.customerName ? <i name="text" class="el-icon-tickets el-icon--right"></i> : '-'}
                  </span>
                </el-popover>
              );
            },
          },
          {
            label: '业主名称',
            prop: 'ownerName',
            showOverflowTooltip: false,
          },
          {
            label: '业主状态',
            width: 140,
            showOverflowTooltip: false,
            render: (h, { row }) => <span style={{ 'white-space': 'pre-line' }}>{row.ownerStatusText}</span>,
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
            label: '合同号',
            prop: 'contractNos',
            showOverflowTooltip: true,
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
                chargeRecord: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'chargeRecord', row)}>
                    收款记录
                  </el-button>
                ),
                recRecord: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'recRecord', row)}>
                    应收明细
                  </el-button>
                ),
                falsifyRecord: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'falsifyRecord', row)}>
                    违约金明细
                  </el-button>
                ),
                adjustRecord: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'adjustRecord', row)}>
                    调整明细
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
                basicAdjust: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'basicAdjust', row)}>
                    基本费调整
                  </el-button>
                ),
                penalAdjust: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'penalAdjust', row)}>
                    违约金调整
                  </el-button>
                ),
              };
              const SHOW_BTN_ARR = this.getPermissionBtn(Object.keys(BTN_ARR).filter((i) => BTN_ARR[i]));
              return this.TableHandleMore(h, BTN_ARR, SHOW_BTN_ARR);
            },
          },
        ],
        currentRow: null,
      };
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
        if (!row.table?.length) {
          const data = await this.getSelectData({
            apiName: 'getCustomerDetails',
            format: false,
            params: {
              id: row.customerId,
              type: row.customerType,
              projectId: this.params.projectId || this.keywords.projectId,
            },
          });
          row.table = [data];
        }
      },
      rowClassName({ row }) {
        const result =
          `${this.currentRow?.chargeObjectId}${this.currentRow?.customerId}` === `${row.chargeObjectId}${row.customerId}`
            ? 'current-row row--current'
            : '';
        return result;
      },
      rowClick(row) {
        this.currentRow = row;
      },
      sortChange({ order }) {
        const _OBJ = {
          ascending: 0,
          descending: 1,
          null: '',
        };
        this.params.orderBy = _OBJ[order];
        this.getTableData();
      },
    },
  };
</script>

<style scoped>
  ::v-deep .waringColor {
    color: #f55023;
  }
</style>
