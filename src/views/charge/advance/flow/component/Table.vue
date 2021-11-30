<template>
  <div class="table" v-loading="isLoading">
    <elm-table
      ref="elTable"
      border
      @pageChange="getTableData"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      show-summary
      :summary-method="(param) => getSummaries(param, ['amount'])"
      @selection-change="(val) => this.$emit('action', 'selectTable', val)"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common';
  import { getSummaries } from '@/utils/util';
  import { COLUMNS } from '../constant/columns';

  export default {
    name: 'PageTable',
    computed: {
      ...mapState({
        total: (state) => state.table.total,
        // tableData: (state) => state.table.tableData,
        // 造数据
        tableData: () => {
          return [
            { id: 1, amount: 300, businessNo: 12, businessTime: '2021-2-13', projectText: '国人通信' },
            { id: 2, amount: 100, businessNo: 34, businessTime: '2021-2-10', projectText: '国人通信' },
            { id: 3, amount: 200, businessNo: 56, businessTime: '2021-2-14', projectText: '国人通信' },
            { id: 4, amount: 600, businessNo: 78, businessTime: '2021-2-11', projectText: '国人通信' },
          ];
        },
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
            fixed: 'right',
            render: (h, { row }) => {
              return (
                <div>
                  <el-button type="text" size="medium" disabled={false} on-click={() => this.$emit('action', 'redHedge', row.id)}>
                    红冲
                  </el-button>
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'logs', row)}>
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
      getSummaries,
    },
  };
</script>
