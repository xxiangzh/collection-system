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
      max-height="737px"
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
        // tableData: [],
        columns: [
          ...COLUMNS,
          {
            label: '操作',
            width: 160,
            prop: 'name',
            fixed: 'right',
            render: (h, { row }) => {
              const BTN_ARR = {
                // 测试环境打开 ping++ 的分账
                assign: (
                  <el-button
                    type="text"
                    size="medium"
                    on-click={() => this.$emit('action', 'assign', row)}
                    disabled={
                      row.payChannel !== 'PAY_KUAIQIAN' &&
                      !(
                        row.payChannel === 'PAY_PING_PLUS_PLUS' &&
                        ['test', 'localhost'].includes(import.meta.env.VITE_MODE_API_KEY)
                      )
                    }
                  >
                    分账
                  </el-button>
                ),
                update: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'edit', row)}>
                    修改
                  </el-button>
                ),
                allocation: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'allocation', row)}>
                    分配项目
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
    created() {
      this.getTableData();
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      handleCommand({ row, clickKey }) {
        this.$emit('action', clickKey, row);
      },
    },
  };
</script>
