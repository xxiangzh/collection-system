<template>
  <div>
    <div class="table" v-loading="isLoading">
      <!-- <div class="sub-descript">
        <svg-icon name="warning"></svg-icon>
        合同审核 <span>{{ total || 0 }}</span> 条
      </div> -->
      <elm-table
        border
        @pageChange="getTableData"
        :columns="columns"
        :data="tableData"
        :total="total"
        :listQuery.sync="params"
        :queryParams="GLOBAL.queryField"
        :highlight-current-row="false"
        ref="tableRef"
        max-height="600"
        class="myTable"
      />
    </div>
    <el-dialog
      :title="dialogData.curDialogTitle"
      lock-scroll
      class="normal-dialog"
      width="1000px"
      :visible.sync="dialogData.dialogVisible"
    >
      <elm-table
        border
        max-height="400"
        :columns="dialogData.columns"
        :data="dialogData.tableData"
        :highlight-current-row="true"
      />
    </el-dialog>
  </div>
</template>

<script lang="jsx">
  import { mapState, mapActions } from 'vuex';
  import CommonApi from '@/views/contract/service/api';
  import { SET_QUERY } from '@/store/mutation-types/common';
  import { useSearch } from '@/hooks/event/useSearch';
  import { COLUMNS, LOGS_COLUMNS } from '../constant/columns';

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
        dialogData: {
          curDialogTitle: '',
          tableData: [],
          columns: [],
          dialogVisible: false,
        },
        columns: [
          ...COLUMNS,
          {
            label: '操作',
            width: 100,
            fixed: 'right',
            render: (h, { row }) => {
              return (
                <div>
                  <el-button
                    type="text"
                    size="medium"
                    {...this.directives.detail}
                    on-click={() => this.detailRoute('detail', row)}
                  >
                    查看
                  </el-button>
                  {/*
                  {row.checkStatus === 'APPROVED' && (
                    <el-button
                      type="text"
                      size="medium"
                      {...this.directives.eaudit}
                      on-click={() => this.detailRoute('recheck', row)}
                      disabled={row.contractStatus === 'TERMINATED'}
                    >
                      复审
                    </el-button>
                  )}
                  {row.checkStatus !== 'APPROVED' && (
                    <el-button
                      type="text"
                      size="medium"
                      on-click={() => this.detailRoute('check', row)}
                      {...this.directives.audit}
                      disabled={
                        row.contractStatus === 'TERMINATED' ||
                        row.checkStatus === 'RECHECK_APPROVED' ||
                        row.checkStatus === 'REJECTED' ||
                        row.checkStatus === 'RECHECK_REJECTED'
                      }
                    >
                      审核
                    </el-button>
                  )} */}
                  <el-button
                    type="text"
                    size="medium"
                    {...this.directives.log}
                    on-click={() => this.openDialog('logs', row.contractId)}
                  >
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
      detailRoute(type, row) {
        this.$router.push({
          path: `${this.$route.path}/detail/${type}/${row.contractId}`,
          query: {
            contractType: row.contractType,
            checkStatus: row.checkStatus,
          },
        });
      },
      // 打开弹窗，日志
      async openDialog(type, contractId) {
        const typeData = {
          logs: {
            curDialogTitle: '操作日志',
            columns: LOGS_COLUMNS,
          },
        };
        const { data } = await CommonApi.baseApi({ contractId }, type);
        this.dialogData = {
          tableData: data,
          ...typeData[type],
        };
        this.$set(this.dialogData, 'dialogVisible', true);
      },
      // 反审核
      async handleCheck(type, contractId) {
        await CommonApi.baseApi({ checkStatus: 'NOAPPROVE', contract: { contractId } }, type);
        useSearch();
      },
    },
    created() {
      useSearch();
    },
  };
</script>
