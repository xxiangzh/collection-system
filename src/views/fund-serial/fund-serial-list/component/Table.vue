<template>
  <div class="table" v-loading="isLoading">
    <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      交易合计金额: <span>{{ statistData.tranAmount }}</span> ，收入交易金额:
      <span>{{ statistData.inTranAmount }}</span> ，支出交易金额: <span>{{ statistData.outTranAmount }}</span> ，已平账金额:
      <span>{{ statistData.allocAmount }}</span> ，未平账金额:
      <span>{{ statistData.notAllocAmount }}</span>
    </div>
    <elm-vxe-table
      border
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      :row-key="rowKey"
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
  import { COLUMNS } from '../constant/columns';
  import tableSelectMixins from '@/mixins/tableSelectMixins';

  export default {
    mixins: [tableSelectMixins],
    name: 'PageTable',
    computed: {
      ...mapState({
        statistData: (state) => state.statistics.statistData,
      }),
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
            width: 190,
            fixed: 'right',
            render: (h, { row }) => {
              const BTN_ARR = {
                alloc: (
                  <el-button
                    type="text"
                    size="medium"
                    on-click={() => this.$emit('action', 'alloc', row)}
                    disabled={!(row.allocState === 'NOT' || row.allocState === 'PART')}
                  >
                    平账
                  </el-button>
                ),
                detail: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'detail', row)}>
                    平账明细
                  </el-button>
                ),
                bxfkClaim: row.fundTranType === 'OUT' && (
                  <el-button
                    type="text"
                    size="medium"
                    on-click={() => this.$emit('action', 'bxfkClaim', row)}
                    disabled={!(row.allocState === 'NOT' || row.allocState === 'PART')}
                  >
                    付款认领
                  </el-button>
                ),
                paymentClaim: row.fundTranType === 'IN' && (
                  <el-button
                    type="text"
                    size="medium"
                    on-click={() => this.$emit('action', 'paymentClaim', row)}
                    disabled={!(row.allocState === 'NOT' || row.allocState === 'PART')}
                  >
                    退汇认领
                  </el-button>
                ),
                // electronicReceipt: (
                //   <el-button
                //     type="text"
                //     size="medium"
                //     on-click={() => this.$emit('action', 'electronicReceipt', row)}
                //   >
                //     电子回单
                //   </el-button>
                // ),
              };
              const SHOW_BTN_ARR = this.getPermissionBtn(Object.keys(BTN_ARR).filter((i) => BTN_ARR[i]));
              return this.TableHandleMore(h, BTN_ARR, SHOW_BTN_ARR);
            },
          },
        ],
        rowKey: 'id',
      };
    },
    watch: {
      tableData: {
        handler() {
          this.handleSelectionChange([]);
        },
      },
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      handleSelectionChange(rows) {
        this.$emit('action', 'checked', rows);
      },
      getSummaries(param) {
        const { columns, data } = param;
        const sums = [];
        columns.forEach((column, index) => {
          if (index === 1) {
            sums[index] = '分页总计';
            return;
          }
          if (['tranAmount', 'allocAmount', 'notAllocAmount'].includes(column.property)) {
            const values = data.map((item) => Number(item[column.property]));
            sums[index] = values
              .reduce((prev, curr) => {
                return prev.plus(curr || 0);
              }, this.Big(0))
              .toNumber();
          }
        });

        return sums;
      },
    },
  };
</script>
<style lang="scss"></style>
