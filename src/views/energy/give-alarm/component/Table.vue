<template>
  <div class="table" v-loading="isLoading">
    <!-- <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      已抄表 <span>{{ statistData.hadReadingCount }}</span> 个，未抄表 <span>{{ statistData.notReadingCount }}</span> 个，完成率
      <span>{{ (statistData.percentageComplete || 0) * 100 }}%</span>
    </div> -->
    <elm-vxe-table
      border
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      :max-height="tableHeight"
      @pageChange="getTableData"
      @selection-change="handleSelectionChange"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common';
  import { COLUMNS } from '../constant/columns';
  import { formatTime } from '@/utils/util.js';

  export default {
    name: 'PageTable',
    computed: {
      ...mapState({
        total: (state) => state.table.total,
        tableData: (state) => state.table.tableData,
        isLoading: (state) => state.common.isLoading,
        statistData: (state) => state.statistics.statistData,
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
        return this.$store.state.table.isExpand ? '585px' : '633px';
      },
    },
    data() {
      return {
        columns: [
          ...COLUMNS,
          {
            label: '操作',
            width: 200,
            fixed: 'right',
            render: (h, { row }) => {
              const isCurMonth = row.receivableMonth === formatTime(new Date(), '{y}-{m}');
              const BTN_ARR = {
                detail: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'detail', row)}>
                    查看
                  </el-button>
                ),
                update: (
                  <el-button
                    type="text"
                    size="medium"
                    on-click={() => this.$emit('action', 'update', row)}
                    disabled={row.state !== 0 && row.state !== 3}
                  >
                    修改
                  </el-button>
                ),
                audit: (
                  <el-button
                    type="text"
                    size="medium"
                    on-click={() => this.$emit('action', 'audit', row)}
                    disabled={row.state !== 0 && row.state !== 3}
                  >
                    复核
                  </el-button>
                ),
                updatePriorPeriodReading: (
                  <el-button
                    type="text"
                    size="medium"
                    on-click={() => this.$emit('action', 'updatePriorPeriodReading', row)}
                    disabled={!(([2].includes(row.state) && isCurMonth) || [0, 3].includes(row.state))}
                  >
                    修改上期读数
                  </el-button>
                ),
                updateCurrentPeriodReading: (
                  <el-button
                    type="text"
                    size="medium"
                    on-click={() => this.$emit('action', 'updateCurrentPeriodReading', row)}
                    disabled={!(([2].includes(row.state) && isCurMonth) || [0, 3].includes(row.state))}
                  >
                    修改本期读数
                  </el-button>
                ),
              };
              const SHOW_BTN_ARR = this.getPermissionBtn(Object.keys(BTN_ARR).filter((i) => BTN_ARR[i]));
              return this.TableHandleMore(h, BTN_ARR, SHOW_BTN_ARR);
            },
          },
        ],
      };
    },
    watch: {
      tableData: {
        handler() {
          this.handleSelectionChange([]);
        },
      },
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      handleSelectionChange(rows) {
        this.$emit('action', 'checked', rows);
      },
    },
  };
</script>
<style lang="scss"></style>
