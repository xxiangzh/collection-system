<template>
  <div class="table">
    <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      短信组合 <span>{{ total || 0 }}</span> 条
    </div>
    <elm-table
      v-loading="isLoading"
      border
      max-height="600"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="true"
      @pageChange="getTableData"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common.js';
  import ElmPopover from '@/components/Elm-popover/index.vue';
  import { COLUMNS } from '../constant/columns';

  export default {
    name: 'PageTable',
    computed: {
      ...mapState({
        total: (state) => state.table.total,
        tableData: (state) => state.table.tableData,
        statistData: (state) => state.statistics.statistData,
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
            width: 220,
            prop: 'name',
            fixed: 'right',
            render: (h, { row, $index }) => {
              return (
                <div>
                  <el-button
                    type="text"
                    disabled={row.isEnabled}
                    {...this.directives.detail}
                    on-click={() => this.$emit('action', 'detail', row)}
                  >
                    详情
                  </el-button>
                  <el-button
                    type="text"
                    disabled={row.isEnabled}
                    {...this.directives.update}
                    on-click={() => this.$emit('action', 'edit', row)}
                  >
                    修改
                  </el-button>
                  <ElmPopover
                    buttonType="text"
                    message={row.isEnabled ? '确认禁用该短信组合？' : '确认启用该短信组合？'}
                    buttonText={row.isEnabled ? '禁用' : '启用'}
                    uniqueId={$index}
                    {...this.directives.enable}
                    on-confirm={() => this.$emit('action', 'enable', row)}
                  />
                  <el-button
                    type="text"
                    disabled={row.isEnabled}
                    {...this.directives.delete}
                    on-click={() => this.$emit('action', 'del', row)}
                  >
                    删除
                  </el-button>
                  <el-button type="text" {...this.directives.log} on-click={() => this.$emit('action', 'updateLogs', row)}>
                    日志
                  </el-button>
                </div>
              );
            },
          },
        ],
      };
    },
    created() {
      this.getTableList();
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      ...mapActions('statistics', ['getStatisticData']),
      getTableList() {
        this.getTableData();
        this.getStatisticData();
      },
    },
  };
</script>
