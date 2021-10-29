<template>
  <div class="table">
    <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      欠费房间 <span>{{ total }}</span> 间， 欠费金额<span> {{ statistData.arrearsAmount }}</span>
      元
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
  import { COLUMNS } from '../constant/columns';

  export default {
    name: 'PageTable',
    computed: {
      ...mapState({
        total: (state) => state.table.total,
        // tableData: (state) => state.table.tableData,
        statistData: (state) => ({
          arrearsAmount: state.statistics.statistData?.arrearsAmount || 0,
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
            render: (h, { row }) => {
              return (
                <div>
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'detail', row)}>
                    欠费明细
                  </el-button>
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'print', row)}>
                    打印
                  </el-button>
                  <el-dropdown on-command={this.handleCommand}>
                    <el-button type="text" size="medium" class="el-dropdown-link ml-10">
                      电子推送<i class="el-icon-arrow-down el-icon--right"></i>
                    </el-button>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item command={{ row, clickKey: 'WXPush' }}>公众号推送</el-dropdown-item>
                      <el-dropdown-item command={{ row, clickKey: 'SMSPush' }}>短信推送</el-dropdown-item>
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
      ...mapActions('statistics', ['getStatisticData']),
      getTableList() {
        this.getTableData();
      },
      handleCommand({ row, clickKey }) {
        this.$emit('action', clickKey, row);
      },
    },
  };
</script>
