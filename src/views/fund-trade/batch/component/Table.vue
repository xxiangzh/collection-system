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
            width: 220,
            fixed: 'right',
            render: (h, { row }) => {
              const BTN_ARR = {
                download: (
                  <el-button
                    type="text"
                    size="medium"
                    on-click={() => this.$emit('action', 'download', row)}
                    disabled={!row.fileUrl}
                  >
                    文件下载
                  </el-button>
                ),
                detail: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'detail', row)}>
                    批次详情
                  </el-button>
                ),
                retryRecon: (
                  <el-button
                    type="text"
                    size="medium"
                    on-click={() => this.$emit('action', 'retryRecon', row)}
                    disabled={!(row.reconType === 'active' && row.batchState === 'SUCCESS')}
                  >
                    重试对账
                  </el-button>
                ),
                retry: (
                  <el-button
                    type="text"
                    size="medium"
                    on-click={() => this.$emit('action', 'retry', row)}
                    disabled={!(row.reconType === 'active' && (row.batchState === 'RETRY' || row.batchState === 'FAIL'))}
                  >
                    重试
                  </el-button>
                ),
              };
              const SHOW_BTN_ARR = this.getPermissionBtn(Object.keys(BTN_ARR).filter((i) => BTN_ARR[i]));

              this.columns[this.columns.length - 1].width = SHOW_BTN_ARR.reduce(
                (acc, cur) => acc.plus({ download: 60, detail: 60, retryRecon: 60, retry: 30 }[cur] || 0),
                this.Big((SHOW_BTN_ARR.length + 1) * 10)
              ).toNumber();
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
