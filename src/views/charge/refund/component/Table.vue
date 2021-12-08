<!--
 * @Author: your name
 * @Date: 2021-12-01 10:56:49
 * @LastEditTime: 2021-12-03 13:51:18
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \collection-system\src\views\charge\refund\component\Table.vue
-->
<template>
  <div class="table" v-loading="isLoading">
    <!-- <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      分摊方案 <span>{{ total }}</span> 条
    </div> -->
    <elm-table
      border
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      :summary-method="getSummaries"
      show-summary
      row-key="shareRuleId"
      @pageChange="getTableList"
      @select="handleSelectRow"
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
        // tableData: (state) => state.table.tableData,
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
        tableData: [{ projectName: 100 }, { projectName: 1200 }],
        totalNum: { projectName: 400 },
        columns: [
          ...COLUMNS,
          {
            label: '操作',
            // width: 230,
            prop: 'name',
            // fixed: 'right',
            render: (h, { row }) => {
              return (
                <div>
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'edit', row)}>
                    审核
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
      ...mapActions('statistics', ['getStatisticData']),
      getTableList() {
        this.getTableData();
      },
      getSummaries(params) {
        const { columns } = params;
        const sums = [];
        columns.forEach((column) => {
          if (this.totalNum[column.property]) {
            sums.push(this.totalNum[column.property]);
          } else {
            sums.push('-');
          }
        });
        sums[0] = '合计';
        return sums;
      },
      handleSelectRow(selection) {
        if (selection.length === 0) {
          return;
        }
        console.log(selection, 'selection');
        this.totalNum = [{ projectName: 600 }, { projectName: 1200 }, { projectName: 100 }];
        this.getSummaries({ columns: this.columns, data: this.totalNum });
      },
      // handleSelectionChange(selection) {
      //   console.log(selection);
      //   this.getSummaries({
      //     columns: this.columns_table,
      //     data: selection,
      //   });
      // },
      // getSummaries(param) {
      //   // console.log(param);
      //   const { columns, data } = param;
      //   this.columns_table = columns;
      //   const sums = [];
      //   columns.forEach((column, index) => {
      //     // if (index === 0) {
      //     //   sums[index] = '';
      //     //   return;
      //     // }
      //     if (index === 0) {
      //       sums[index] = '总计';
      //       return;
      //     }
      //     console.log(data, 'data');
      //     const values = data.map((item) => Number(item[column.property]));
      //     // console.log(values);
      //     // if (!values.every((value) => isNaN(value))) {
      //     sums[index] = values.reduce((prev, curr) => {
      //       // const value = Number(curr);
      //       // if (!isNaN(value)) {
      //       return prev + curr;
      //       // } else {
      //       // return prev;
      //       // }
      //     }, 0);
      //     sums[index] += ' 元';
      //     // } else {
      //     //   sums[index] = 'N/A';
      //     // }
      //   });
      //   console.log(sums, 'fmkfjek');
      //   return sums;
      // },
    },
  };
</script>
