<template>
  <div>
    <el-tabs
      v-model="curTab"
      type="card"
      @tab-click="
        () => {
          delete params.contractStatus;
          pageRefresh(curTab === 'ALL' ? { ...params } : { ...params, contractStatus: curTab });
        }
      "
    >
      <el-tab-pane
        v-for="({ queryStatusText, queryStatus, total }, index) in statistData"
        :key="index"
        :label="queryStatusText"
        :name="queryStatus"
      >
        <div slot="label">
          {{ queryStatusText }}<span class="tabTotalCount">{{ total }}</span>
        </div>
      </el-tab-pane>
    </el-tabs>
    <el-button type="primary" style="margin-bottom: 10px" @click="$router.push(`${$route.path}/detail/add`)">+ 新建</el-button>
    <div class="table" v-loading="isLoading">
      <div class="sub-descript">
        <svg-icon name="warning"></svg-icon>
        分摊方案 <span>{{ total }}</span> 条
      </div>
      <elm-table
        border
        @pageChange="pageRefresh"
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
  import { MessageBox } from 'element-ui';
  import CommonApi from '@/views/contract/service/api';
  import { pageRefresh } from '@/views/contract/service/interactors';
  import { COLUMNS, LOGS_COLUMNS, REVISIONS_COLUMNS } from '../constant/columns';

  export default {
    name: 'PageTable',
    computed: {
      ...mapState({
        total: (state) => state.table.total,
        tableData: (state) => state.table.tableData,
        statistData: (state) => state.statistics.statistData,
        isLoading: (state) => state.common.isLoading,
        params: (state) => state.common.tableQuery,
      }),
    },
    watch: {
      statistData(val) {
        if (this.curTab === '0') this.curTab = Object.values(val)[0].queryStatus;
      },
    },
    data() {
      return {
        curTab: 0,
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
            width: 250,
            fixed: 'right',
            render: (h, { row }) => {
              return (
                <div>
                  <el-button
                    type="text"
                    size="medium"
                    disabled={row.checkStatus !== 'NOAPPROVE'}
                    on-click={() => this.detailRoute('update', row.id)}
                  >
                    编辑
                  </el-button>
                  <el-button type="text" size="medium" on-click={() => this.detailRoute('modify', row.id)}>
                    变更
                  </el-button>
                  <el-button type="text" size="medium" on-click={() => this.detailRoute('renew', row.id)}>
                    续签
                  </el-button>
                  <el-button
                    type="text"
                    size="medium"
                    disabled={row.contractStatus === 'TERMINATED'}
                    on-click={() => this.terminate(row.id)}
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
                        <el-button type="text" size="medium" on-click={() => this.openDialog('logs', row.id)}>
                          日志
                        </el-button>
                      </el-dropdown-item>
                      <el-dropdown-item>
                        <el-button type="text" size="medium" on-click={() => this.openDialog('revisions', row.id)}>
                          历史版本
                        </el-button>
                      </el-dropdown-item>
                      <el-dropdown-item>
                        <el-button
                          type="text"
                          size="medium"
                          disabled={row.checkStatus !== 'NOAPPROVE'}
                          on-click={() => this.deleteData({ id: row.id, text: '是否确认删除该合同？删除后不可找回。' })}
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
      pageRefresh,
      ...mapActions('deletes', ['deleteData']),
      // 路由跳转
      detailRoute(type, id) {
        this.$router.push({
          path: `${this.$route.path}/detail/${type}/${id}`,
        });
      },
      // 打开弹窗，历史版本和日志
      async openDialog(type, id) {
        switch (type) {
          case 'logs':
            const logsData = await CommonApi.baseApi({ id }, 'logs');
            this.dialogData = {
              tableData: logsData.data,
              curDialogTitle: '操作日志',
              columns: LOGS_COLUMNS,
            };
            break;
          case 'revisions':
            const revisionsData = await CommonApi.baseApi({ id }, 'revisions');
            this.dialogData = {
              tableData: revisionsData.data,
              curDialogTitle: '历史版本',
              columns: REVISIONS_COLUMNS,
            };
            break;
          default:
            break;
        }
        this.$set(this.dialogData, 'dialogVisible', true);
      },
      // 终止合同
      async terminate(id) {
        MessageBox.confirm(`确定要提前终止合同？终止后不可撤回。`, '终止合同', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          customClass: 'danger-msg',
          center: true,
        })
          .then(async () => {
            await CommonApi.baseApi({ id }, 'terminate');
            this.pageRefresh();
          })
          .catch((err) => {
            console.log(err);
          });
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
  .tabTotalCount {
    padding: 3px 6px;
    margin-left: 4px;
    background: #f55023;
    color: #fff;
    border-radius: 20px;
    font-size: 12px;
  }
  ::v-deep .el-tabs__item {
    background: #f3f6fb;
    &.is-active {
      background: #fff;
    }
  }
  ::v-deep .el-dropdown-link {
    cursor: pointer;
    color: #409eff;
  }
  ::v-deep .el-icon-arrow-down {
    font-size: 12px;
  }
</style>
