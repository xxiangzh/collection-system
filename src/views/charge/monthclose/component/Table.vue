<template>
  <div class="table" v-loading="isLoading">
    <elm-vxe-table
      border
      @pageChange="getTableData"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      max-height="633px"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common';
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
    },
    data() {
      return {
        columns: [
          ...COLUMNS,
          {
            label: '操作',
            width: 105,
            fixed: 'right',
            render: (h, { row }) => {
              const BTN_ARR = {
                settle: (
                  <el-button
                    type="text"
                    size="medium"
                    disabled={!row.isClickable}
                    on-click={() => this.$emit('action', row.isEnabled ? 'resettle' : 'settle', row)}
                  >
                    {row.isEnabled ? '反月结' : '月结'}
                  </el-button>
                ),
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
    },
  };
</script>
