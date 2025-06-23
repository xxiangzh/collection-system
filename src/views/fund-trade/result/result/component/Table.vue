<template>
  <div class="table" v-loading="isLoading">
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
      :row-config="{ height: 96 }"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common.js';
  import { COLUMNS, isBalance } from '../constant/columns';
  import { hasMenuPermission } from '@/directives/button.js';
  import { createStore } from '@/store';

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
          ...COLUMNS,
          {
            label: '操作',
            width: 120,
            fixed: 'right',
            render: (h, { row }) => {
              const BTN_ARR = {
                preview: hasMenuPermission(this.errorPreviewRoute.path) && (
                  <el-button
                    type="text"
                    size="medium"
                    on-click={() => this.$emit('action', 'preview', row, createStore(this.errorPreviewRoute))}
                  >
                    查看
                  </el-button>
                ),
                detail: hasMenuPermission(this.errorDetailRoute.path) && (
                  <el-button
                    type="text"
                    size="medium"
                    on-click={() => this.$emit('action', 'detail', row, createStore(this.errorDetailRoute))}
                    disabled={isBalance(row)}
                  >
                    差错明细
                  </el-button>
                ),
              };

              return this.TableHandleMore(
                h,
                BTN_ARR,
                Object.keys(BTN_ARR).filter((i) => BTN_ARR[i])
              );
            },
          },
        ],
        errorPreviewRoute: {
          path: '/fund-trade/result/error-preview',
          meta: {
            typeName: 'fund-trade-result-error-preview',
          },
        },
        errorDetailRoute: {
          path: '/fund-trade/result/error-detail',
          meta: {
            typeName: 'fund-trade-result-error-detail',
          },
        },
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
    },
  };
</script>
