<!--
 * @Author: your name
 * @Date: 2021-10-26 10:58:13
 * @LastEditTime: 2021-12-09 10:48:55
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\views\receivable\falsify\detail\component\Table.vue
-->
<template>
  <div class="table" v-loading="isLoading">
    <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      违约金数量 <span>{{ statistData.penalSum }}</span> 条，金额<span> {{ statistData.penalAmount }}</span> 元；违约减免数<span>
        {{ statistData.reductionSum }}</span
      >
      条，金额<span> {{ statistData.reductionAmount }}</span>
      元
    </div>
    <elm-table
      border
      @pageChange="getTableList"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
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
          penalAmount: state.statistics.statistData?.penalAmount || 0,
          penalSum: state.statistics.statistData?.penalSum || 0,
          reductionAmount: state.statistics.statistData?.reductionAmount || 0,
          reductionSum: state.statistics.statistData?.reductionSum || 0,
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
            width: 100,
            prop: 'name',
            fixed: 'right',
            render: (h, { row }) => {
              return (
                <div>
                  <el-button
                    type="text"
                    size="medium"
                    disabled={row.canReduce === 0}
                    on-click={() => this.$emit('action', 'reduction', row)}
                  >
                    减免
                  </el-button>
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'log', row)}>
                    日志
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
      // ...mapActions('statistics', ['getStatisticData']),
      getTableList() {
        this.getTableData();
      },
    },
  };
</script>
