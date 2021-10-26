<template>
  <div class="table" v-loading="isLoading">
    <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      公众号配置 <span>{{ total }}</span> 条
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
  import ElmPopover from '@/components/Elm-popover/index.vue';
  import { COLUMNS } from '../constant/columns';

  export default {
    name: 'PageTable',
    computed: {
      ...mapState({
        total: (state) => state.table.total,
        // tableData: (state) => state.table.tableData,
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
        tableData: [
          {
            projectName: '1',
          },
        ],
        columns: [
          ...COLUMNS,
          {
            label: '操作',
            width: 210,
            prop: 'name',
            fixed: 'right',
            render: (h, { $index, row }) => {
              return (
                <div>
                  <ElmPopover
                    uniqueId={$index}
                    button-text={row.isOnline ? '禁用' : '启用'}
                    message={`是否确认${row.isOnline ? '禁用' : '启用'}？`}
                    on-confirm={() => this.$emit('action', 'cancellation', row)}
                    buttonType="text"
                  />
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'edit', row)}>
                    修改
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
      getTableList() {
        this.getTableData();
      },
      handleCommand({ row, clickKey }) {
        this.$emit('action', clickKey, row);
      },
    },
  };
</script>
