<template>
  <div class="table" v-loading="isLoading">
    <elm-table
      border
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      row-key="shareRuleId"
      :max-height="tableHeight"
      @pageChange="getTableData"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common.js';
  import columnsObj from '../constant/columns';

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
      tableHeight() {
        return this.$store.state.table.isExpand ? '600px' : '648px';
      },
    },
    data() {
      return {
        // tableData: [{ projectName: 100 }, { projectName: 1200 }],
        // totalNum: { projectName: 400 },
        columns: [
          ...columnsObj.COLUMNS,
          {
            label: '操作',
            prop: 'name',
            minWidth: 150,
            fixed: 'right',
            render: (h, { row }) => {
              return (
                <div>
                  <el-button
                    type="text"
                    size="medium"
                    {...this.directives.detail}
                    on-click={() => this.$emit('action', 'detail', row)}
                  >
                    详情
                  </el-button>
                  <el-button
                    type="text"
                    size="medium"
                    disabled={row.checkStatus !== 'CONFIRMED'}
                    {...this.directives.refund}
                    on-click={() => this.$emit('action', 'refund', row)}
                  >
                    退款
                  </el-button>
                  {/* <el-button
                    type="text"
                    size="medium"
                    {...this.directives.invoicing}
                    on-click={() => this.$emit('action', 'invoicing', row)}
                  >
                    查看收据
                  </el-button> */}
                  <el-button type="text" size="medium" {...this.directives.log} on-click={() => this.$emit('action', 'log', row)}>
                    日志
                  </el-button>
                </div>
                // <el-button
                //   type="text"
                //   size="medium"
                //   {...this.directives.confirm}
                //   disabled={row.checkStatus !== 'NOCONFIRM'}
                //   on-click={() => this.$emit('action', 'examine', row)}
                // >
                //   确认
                // </el-button>
              );
            },
          },
        ],
      };
    },
    mounted() {
      columnsObj.sendThis(this);
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      ...mapActions('statistics', ['getStatisticData']),
    },
  };
</script>
