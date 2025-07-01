<template>
  <div class="table" v-loading="isLoading">
    <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      交易金额: <span>{{ statistData.tranAmount }}</span> ，已平账金额: <span>{{ statistData.allocAmount }}</span> ，未平账金额:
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
            width: 120,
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
