<!--
 * @Author: your name
 * @Date: 2021-10-26 10:58:13
 * @LastEditTime: 2021-11-01 10:27:55
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\views\receivable\falsify\customer\component\Table.vue
-->
<template>
  <div class="table" v-loading="isLoading">
    <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      违约金数量 <span>{{ statistData.penalSum }}</span> 条，金额<span> {{ statistData.penalAmount }}</span>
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
      :row-key="(row) => `${row.userId} + ${row.receivableDate} + ${row.id} + ${row.receivableObjectNameNo}`"
      :tree-props="{ children: 'receivablePenalVOS', hasChildren: 'hasChildren' }"
      ref="table"
      v-if="!isLoading"
      @expand-change="handleExpandChange"
    />
    <!-- lazy -->
    <!-- :load="load" -->
    <div style="height: 400px" v-if="isLoading"></div>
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
        columns: COLUMNS,
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      // ...mapActions('statistics', ['getStatisticData']),
      getTableList() {
        this.getTableData();
      },
      // TODO: 表格懒加载实现重载
      toggleRowExpansion(row) {
        // console.log(this.$refs.tablee.store.states)
        // this.$refs.table.store.states.treeData = {};
        for (const i of this.tableData) {
          if (i.id !== row.id) {
            this.$refs.table.toggleRowExpansion(i, false);
          }
        }
      },
      handleExpandChange(row, expanded) {
        if (expanded) {
          this.toggleRowExpansion(row);
        }
      },
      // async load(row, treeNode, resolve) {
      //   row.resolve = resolve;
      //   await getChildTable({ categoryId: row.id, categoryName: row.name, projectId: useProject().projectId }, resolve);
      // },
    },
  };
</script>
