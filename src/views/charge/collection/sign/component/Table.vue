<template>
  <div class="table" v-loading="isLoading">
    <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      托收签约 <span>{{ total }}</span> 条
    </div>
    <elm-table
      border
      @pageChange="getTableData"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      :max-height="tableHeight"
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
        return this.$store.state.table.isExpand ? '505px' : '553px';
      },
    },
    data() {
      return {
        columns: [
          ...COLUMNS,
          {
            label: '操作',
            width: 150,
            prop: 'name',
            fixed: 'right',
            render: (h, { row }) => {
              return (
                <div>
                  <el-button
                    type="text"
                    size="medium"
                    {...this.directives.update}
                    on-click={() => this.$emit('action', 'edit', row)}
                    disabled={row.contractStatus === 'CANCELED'}
                  >
                    修改
                  </el-button>
                  <el-button type="text" size="medium" {...this.directives.log} on-click={() => this.$emit('action', 'log', row)}>
                    日志
                  </el-button>
                  <el-button
                    type="text"
                    size="medium"
                    {...this.directives.rescind}
                    on-click={() => this.$emit('action', 'cancel', row)}
                    disabled={row.contractStatus === 'CANCELED' || row.collectionOrg !== 'FINANCE_UNION'}
                  >
                    解约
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
      handleCommand({ row, clickKey }) {
        this.$emit('action', clickKey, row);
      },
    },
  };
</script>
