<template>
  <div class="table" v-loading="isLoading">
    <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      应收调整数量 <span>{{ total }}</span> 条， 应收调整金额<span> {{ statistData.totalAdjustAmount }}</span>
      元
    </div>
    <elm-vxe-table
      border
      @pageChange="getTableList"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      max-height="540px"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common.js';
  import { COLUMNS } from '../constant/columns';

  export default {
    name: 'PageTable',
    computed: {
      ...mapState({
        total: (state) => state.table.total,
        tableData: (state) => state.table.tableData,
        statistData: (state) => ({
          totalAdjustAmount: state.statistics.statistData?.totalAdjustAmount || 0,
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
          ...COLUMNS,
          {
            label: '操作',
            width: 200,
            prop: 'name',
            fixed: 'right',
            render: (h, { row }) => {
              return (
                <div>
                  <el-button
                    type="text"
                    size="medium"
                    disabled={row.adjustType === 'BONUSHEDGE'}
                    on-click={() => this.$emit('action', 'edit', row)}
                  >
                    退款
                  </el-button>
                  <el-button
                    type="text"
                    size="medium"
                    disabled={row.adjustType === 'BONUSHEDGE'}
                    on-click={() => this.$emit('action', 'edit', row)}
                  >
                    调账
                  </el-button>
                  <el-button
                    type="text"
                    size="medium"
                    disabled={row.adjustType === 'BONUSHEDGE'}
                    on-click={() => this.$emit('action', 'edit', row)}
                  >
                    红冲
                  </el-button>
                  <el-button
                    type="text"
                    size="medium"
                    disabled={row.adjustType === 'BONUSHEDGE'}
                    on-click={() => this.$emit('action', 'edit', row)}
                  >
                    开票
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
      ...mapActions('statistics', ['getStatisticData']),
      getTableList() {
        this.getTableData();
      },
    },
  };
</script>
