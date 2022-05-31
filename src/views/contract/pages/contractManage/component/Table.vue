<template>
  <div>
    <div class="table" v-loading="isLoading">
      <!-- <div class="sub-descript">
        <svg-icon name="warning"></svg-icon>
        {{ curContract }} <span>{{ total }}</span> 条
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
  import { mapActions, mapState } from 'vuex';
  import CommonApi from '@/views/contract/service/api';
  import { SET_QUERY } from '@/store/mutation-types/common';
  import { useSearch } from '@/hooks/event/useSearch';
  import { COLUMNS, LOGS_COLUMNS, REVISIONS_COLUMNS } from '../constant/columns';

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
      curContract() {
        let str;
        switch (this.$route.meta.typeName) {
          case 'contract-multi':
            str = '多经合同';
            break;
          case 'contract-rent':
            str = '租赁合同';
            break;
          default:
            break;
        }
        return str;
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
            width: 270,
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
                  <el-button
                    type="text"
                    size="medium"
                    {...this.directives.update}
                    disabled={!(row.checkStatus === 'NOAPPROVE' && row.contractStatus === 'NEW')}
                    on-click={() => this.detailRoute('update', row)}
                  >
                    编辑
                  </el-button>
                  <el-button
                    disabled={row.checkStatus === 'NOAPPROVE' || row.contractStatus === 'TERMINATED'}
                    type="text"
                    size="medium"
                    {...this.directives.change}
                    on-click={() => this.detailRoute('modify', row)}
                  >
                    变更
                  </el-button>
                  <el-button
                    type="text"
                    disabled={!row.isRenewAble}
                    size="medium"
                    {...this.directives.renewal}
                    on-click={() => this.detailRoute('renew', row)}
                  >
                    续签
                  </el-button>
                  <el-button
                    type="text"
                    size="medium"
                    {...this.directives.end}
                    disabled={
                      row.contractStatus === 'TERMINATED' ||
                      (row.checkStatus === 'NOAPPROVE' && row.contractStatus === 'RENEW') ||
                      (row.checkStatus === 'NOAPPROVE' && row.contractStatus === 'MODIFIED')
                    }
                    on-click={() => this.terminate(row.contractId)}
                  >
                    终止
                  </el-button>
                  <el-dropdown style="margin-left: 10px">
                    <span class="el-dropdown-link">
                      <el-button type="text" size="medium">
                        更多
                      </el-button>
                      <i class="el-icon-arrow-down el-icon--right" />
                    </span>
                    <el-dropdown-menu slot="dropdown" class="handleMenu">
                      <el-dropdown-item>
                        <el-button
                          type="text"
                          size="medium"
                          {...this.directives.log}
                          on-click={() => this.openDialog('logs', row)}
                        >
                          日志
                        </el-button>
                      </el-dropdown-item>
                      <el-dropdown-item>
                        <el-button
                          type="text"
                          size="medium"
                          {...this.directives.history}
                          on-click={() => this.openDialog('revisions', row)}
                        >
                          历史版本
                        </el-button>
                      </el-dropdown-item>
                      <el-dropdown-item>
                        <el-button
                          type="text"
                          size="medium"
                          {...this.directives.delete}
                          disabled={!(row.checkStatus === 'NOAPPROVE' && row.contractStatus === 'NEW')}
                          on-click={() => this.del(row)}
                        >
                          删除
                        </el-button>
                      </el-dropdown-item>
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
      useSearch,
      ...mapActions('deletes', ['deleteData']),
      ...mapActions('table', ['getTableData']),
      ...mapActions('statistics', ['getStatisticData']),
      // 路由跳转
      detailRoute(type, row) {
        this.$router.push({
          path: `${this.$route.path}/detail/${type}/${row.contractId}`,
          query: {
            checkStatus: row.checkStatus,
          },
        });
      },
      // 打开弹窗，历史版本和日志
      async openDialog(type, r) {
        const typeData = {
          logs: {
            curDialogTitle: '操作日志',
            columns: LOGS_COLUMNS,
          },
          revisions: {
            curDialogTitle: '历史版本',
            columns: [
              ...REVISIONS_COLUMNS,
              {
                label: '版本号',
                prop: 'revisionNo',
                showOverflowTooltip: true,
                render: (h, { row, column }) => (
                  <el-button type="text" size="medium" on-click={() => this.detailRoute('detail', row)}>
                    {row[column.property]}
                  </el-button>
                ),
              },
            ],
          },
        };
        const { data } = await CommonApi.baseApi({ contractId: r.contractId }, type);
        this.dialogData = {
          tableData: data,
          ...typeData[type],
        };
        this.$set(this.dialogData, 'dialogVisible', true);
      },
      // 终止合同
      async terminate(contractId) {
        this.$confirm(`确定要提前终止合同？终止后不可撤回。`, '终止合同', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          customClass: 'danger-msg',
          center: true,
        })
          .then(async () => {
            await CommonApi.baseApi({ contractId }, 'terminate');
            useSearch(this.params);
          })
          .catch((err) => {
            console.log(err);
          });
      },
      async del(row) {
        await this.deleteData({ data: { contractId: row.contractId }, text: '是否确认删除该合同？删除后不可找回。' });
        this.getStatisticData();
      },
    },
  };
</script>
<style lang="scss">
  .handleMenu {
    .el-dropdown-menu__item {
      padding: 0;
      .el-button {
        padding: 10px;
        width: 100%;
        text-align: left;
      }
    }
  }
</style>
<style lang="scss" scoped>
  ::v-deep .el-dropdown-link {
    cursor: pointer;
    color: #409eff;
  }
  ::v-deep .el-icon-arrow-down {
    font-size: 12px;
  }
</style>
