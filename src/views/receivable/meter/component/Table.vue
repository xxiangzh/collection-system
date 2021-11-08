<template>
  <div class="table" v-loading="isLoading">
    <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      已抄表读数 <span>{{ statistData.readCount }}</span> 条，未抄表读数<span> {{ statistData.unReadCount }}</span>
      条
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
      ref="tableRef"
      max-height="600"
      :reserve-selection="true"
      row-key="id"
      @selection-change="handleSelectionChange"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common.js';
  import { COLUMNS } from '../constant/columns';

  export default {
    name: 'PageTable',
    props: {
      pageType: {
        type: String,
        default: '0',
      },
    },
    computed: {
      ...mapState({
        total: (state) => state.table.total,
        tableData: (state) => state.table.tableData,
        statistData: (state) => ({
          readCount: state.statistics.statistData?.readCount || 0,
          unReadCount: state.statistics.statistData?.unReadCount || 0,
        }),
        isLoading: (state) => state.common.isLoading,
        meterState: (state) => state[this.$route.path].meterState,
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
            width: 150,
            prop: 'name',
            fixed: 'right',
            render: (h, { row }) => {
              return (
                <div>
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'edit', row)}>
                    修改
                  </el-button>
                  <el-button
                    type="delete"
                    size="medium"
                    disabled={!row.isLock}
                    on-click={() => this.$emit('action', this.meterState === '0' ? 'lock' : 'unlock', row)}
                  >
                    {this.meterState === '0' ? '锁定' : '取消锁定'}
                  </el-button>
                  <el-button type="delete" size="medium" on-click={() => this.$emit('action', 'log', row)}>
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
      ...mapActions('statistics', ['getStatisticData']),
      getTableList() {
        this.getTableData();
      },
      handleSelectionChange(rows) {
        console.log(rows);
      },
    },
  };
</script>
