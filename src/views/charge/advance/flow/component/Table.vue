<template>
  <div class="table" v-loading="isLoading">
    <elm-table
      ref="elTable"
      border
      max-height="540px"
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
        tableData: (state) => state.table.tableData,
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
