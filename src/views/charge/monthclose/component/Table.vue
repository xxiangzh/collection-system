<template>
  <div class="table" v-loading="isLoading">
    <elm-table
      border
      @pageChange="getTableData"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      max-height="633px"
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
            width: 120,
            fixed: 'right',
            render: (h, { row }) => {
              return (
                <div>
                  {/* <el-button
                    type="text"
                    size="medium"
                    disabled={false}
                    {...this.directives.settle}
                    on-click={() => this.$emit('action', row.isEnabled ? 'disable' : 'enable', row)}
                  >
                    {row.isEnabled ? '反月结' : '月结'}
                  </el-button> */}
                  <el-button
                    type="text"
                    size="medium"
                    // disabled={row.isEnabled}
                    {...this.directives.settle}
                    on-click={() => this.$emit('action', row.isEnabled ? 'disable' : 'enable', row)}
                  >
                    月结
                  </el-button>
                  <el-button
                    type="text"
                    size="medium"
                    {...this.directives.log}
                    on-click={() => this.$emit('action', 'logs', row)}
                  >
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
    },
  };
</script>
