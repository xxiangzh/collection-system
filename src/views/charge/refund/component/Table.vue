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
      @selection-change="(val) => this.$emit('action', 'checked', val)"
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
            minWidth: 190,
            fixed: 'right',
            render: (h, { row }) => {
              const BTN_ARR = {
                audit: (
                  <el-button
                    type="text"
                    size="medium"
                    disabled={row.checkStatus !== 'NOAPPROVE'}
                    on-click={() => this.$emit('action', 'examine', row)}
                  >
                    审核
                  </el-button>
                ),
                detail: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'detail', row)}>
                    详情
                  </el-button>
                ),
                refund: (
                  <el-button
                    type="text"
                    size="medium"
                    disabled={row.checkStatus !== 'CONFIRMED' || !row.isEnabled || !(Number(row.amount) > 0)}
                    on-click={() => this.$emit('action', 'refund', row)}
                  >
                    退款
                  </el-button>
                ),
                eaudit: (
                  <el-button
                    type="text"
                    disabled={row.checkStatus !== 'APPROVED'}
                    size="medium"
                    on-click={() => this.$emit('action', 'reExamine', row)}
                  >
                    反审
                  </el-button>
                ),
                invoicing: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'invoicing', row)}>
                    查看收据
                  </el-button>
                ),
                log: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'log', row)}>
                    日志
                  </el-button>
                ),
                confirm: (
                  <el-button
                    type="text"
                    size="medium"
                    disabled={
                      row.confirmStatus !== 'CONFIRMED' ||
                      row.refundType !== 'REFUND' ||
                      !row.isEnabled ||
                      !(Number(row.amount) > 0) ||
                      row.checkStatus !== 'NOAPPROVE'
                    }
                    on-click={() => this.$emit('action', 'confirm', row)}
                  >
                    驳回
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
    mounted() {
      columnsObj.sendThis(this);
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      ...mapActions('statistics', ['getStatisticData']),
    },
  };
</script>
