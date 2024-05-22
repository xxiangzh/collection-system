<template>
  <div class="table">
    <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      催收客户 <span>{{ statistData.chargeObjectsCount || 0 }}</span> 个，总欠费金额
      <span>{{ statistData.totalAmount || 0 }}</span> 元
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
  import { COLUMNS } from '../constant/columns';

  export default {
    name: 'PageTable',
    computed: {
      ...mapState({
        total: (state) => state.table.total,
        tableData: (state) => state.table.tableData,
        statistData: (state) => state.table.statistData,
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
            width: 240,
            prop: 'name',
            fixed: 'right',
            render: (h, { row }) => {
              return (
                <div>
                  <el-button type="text" {...this.directives.collection} on-click={() => this.$emit('action', 'collect', row)}>
                    催收
                  </el-button>
                  <el-button type="text" {...this.directives.export} on-click={() => this.$emit('action', 'export', row)}>
                    导出证据包
                  </el-button>
                  <el-button type="text" {...this.directives.print} on-click={() => this.$emit('action', 'print', row)}>
                    打印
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
                      <el-dropdown-item command="record" style="color: #2D73DA" {...this.directives.detail}>
                        催收详情
                      </el-dropdown-item>
                      <el-dropdown-item command="detail" {...this.directives.queryDetail}>
                        查询明细
                      </el-dropdown-item>
                      <el-dropdown-item command="lawsuit" disabled={row.isLawing === '已诉讼'} {...this.directives.lawsuit}>
                        诉讼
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
    methods: {
      ...mapActions('table', ['getTableData']),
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
