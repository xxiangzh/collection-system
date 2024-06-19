<template>
  <div class="table" v-loading="isLoading">
    <elm-vxe-table
      ref="elTable"
      border
      @pageChange="getTableData"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      :max-height="tableHeight"
      show-summary
      :summary-method="(param) => getSummaries(param, ['amount'])"
      @selection-change="(val) => this.$emit('action', 'selectTable', val)"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common';
  import { getSummaries } from '@/utils/util';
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
        return this.$store.state.table.isExpand ? '585px' : '633px';
      },
    },
    data() {
      return {
        columns: [
          ...COLUMNS.slice(0, 3),
          {
            label: '收费项',
            prop: 'productNames',
            showOverflowTooltip: true,
            minWidth: '120px',
            render: (h, { row }) => {
              return (
                <el-button type="text" size="medium" on-click={() => this.$emit('action', 'product', row)} class="text-ellipsis">
                  {row.productNames}
                </el-button>
              );
            },
          },
          ...COLUMNS.slice(3),
          {
            label: '操作',
            width: 60,
            fixed: 'right',
            render: (h, { row }) => {
              const BTN_ARR = {
                log: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'logs', row)}>
                    日志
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
    methods: {
      ...mapActions('table', ['getTableData']),
      getSummaries,
    },
  };
</script>
