<template>
  <div class="table">
    <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      已启用的催收策略 <span>{{ statistData.enabledCount }}</span> 条，已禁用的催收策略
      <span>{{ statistData.disabledCount }}</span> 条，未启用的催收策略 <span>{{ statistData.noneCount }}</span> 条
    </div>
    <elm-vxe-table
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
            width: 260,
            prop: 'name',
            fixed: 'right',
            render: (h, { row, $index }) => {
              // 催收条件-催收条件
              const isConditionV1 = row.conditionVersion === 1;
              return (
                <div>
                  <el-tooltip effect="dark" placement="top" disabled={!(isConditionV1 && !row.isEnabled)}>
                    <div slot="content">
                      旧版本催收策略不可启用，
                      <br />
                      请重新创建催收策略
                    </div>
                    <ElmPopover
                      buttonType="text"
                      message={row.isEnabled ? '确认禁用该策略？' : '确认启用该策略？'}
                      buttonText={row.isEnabled ? '禁用' : '启用'}
                      uniqueId={$index}
                      {...this.directives.enable}
                      disabled={!row.permission || (isConditionV1 && !row.isEnabled)}
                      on-confirm={() => this.$emit('action', 'enable', row)}
                    />
                  </el-tooltip>
                  <el-tooltip effect="dark" placement="top" disabled={!isConditionV1}>
                    <div slot="content">
                      旧版本催收策略不可修改，
                      <br />
                      请禁用后重新创建催收策略
                    </div>
                    <el-button
                      type="text"
                      disabled={!row.permission || (row.permission && row.isEnabled) || isConditionV1}
                      {...this.directives.update}
                      on-click={() => this.$emit('action', 'edit', row)}
                    >
                      修改
                    </el-button>
                  </el-tooltip>
                  <el-button
                    type="text"
                    disabled={!row.permission || (row.permission && !row.isEnabled)}
                    {...this.directives.assign}
                    on-click={() => this.$emit('action', 'distribute', row)}
                  >
                    分配
                  </el-button>
                  <el-button type="text" {...this.directives.detail} on-click={() => this.$emit('action', 'detail', row)}>
                    策略详情
                  </el-button>
                  <el-dropdown
                    style="margin-left: 10px"
                    trigger="click"
                    on-command={(command) => this.$emit('action', command, row)}
                  >
                    <span class="el-dropdown-link">
                      <el-button type="text">更多</el-button>
                      <i class="el-icon-arrow-down el-icon--right" />
                    </span>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item command="record" style="color: #2D73DA" {...this.directives.record}>
                        策略调度记录
                      </el-dropdown-item>
                      <el-dropdown-item command="switchLogs" style="color: #2D73DA" {...this.directives.enableDetail}>
                        使用详情
                      </el-dropdown-item>
                      {row.isAssigned && (
                        <el-dropdown-item
                          disabled={!row.permission || (row.permission && !row.isEnabled)}
                          command="cancelDistribute"
                          {...this.directives.cancelAssign}
                        >
                          取消分配
                        </el-dropdown-item>
                      )}
                      <el-dropdown-item command="assignLogs" {...this.directives.assignLog}>
                        分配日志
                      </el-dropdown-item>
                      <el-dropdown-item command="updateLogs" {...this.directives.updateLog}>
                        修改日志
                      </el-dropdown-item>
                      <el-dropdown-item
                        command="del"
                        disabled={!row.permission || (row.permission && row.isEnabled)}
                        {...this.directives.delete}
                      >
                        删除
                      </el-dropdown-item>
                    </el-dropdown-menu>
                  </el-dropdown>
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

<style lang="scss" scoped>
  ::v-deep .el-dropdown-link {
    cursor: pointer;
    color: #2d73da;
  }
  ::v-deep .el-icon-arrow-down {
    font-size: 12px;
  }
</style>
