<template>
  <div>
    <el-tabs v-model="curTab" type="card" @tab-click="pageRefresh({ ...params, checkStatus: curTab })">
      <el-tab-pane v-for="{ label, value, total } in tabArr" :key="value" :label="label" :name="value">
        <div slot="label">
          {{ label }}<span class="tabTotalCount">{{ total || 0 }}</span>
        </div>
      </el-tab-pane>
    </el-tabs>
    <div class="table" v-loading="isLoading">
      <div class="sub-descript">
        <svg-icon name="warning"></svg-icon>
        合同审核 <span>{{ total || 0 }}</span> 条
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
  import { mapState } from 'vuex';
  import { pageRefresh } from '@/views/contract/service/interactors';
  import { useDictionary } from '@/hooks/data/useDictsData';
  import CommonApi from '@/views/contract/service/api';
  import { COLUMNS, LOGS_COLUMNS } from '../constant/columns';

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
      statistData(arr) {
        arr.forEach((item) => {
          if (Object.prototype.hasOwnProperty.call(this.tabArr, 'item.queryStatus')) {
            this.$set(this.tabArr[item.queryStatus], 'total', item.total);
          }
        });
      },
    },
    data() {
      return {
        curTab: 'waiting',
        tabArr: {},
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
            width: 150,
            fixed: 'right',
            render: (h, { row }) => {
              return (
                <div>
                  {this.curTab === 'APPROVED' && (
                    <span>
                      <el-button type="text" size="medium" on-click={() => this.detailRoute('detail', row.id)}>
                        查看
                      </el-button>
                      <el-button
                        type="text"
                        size="medium"
                        style="margin-right: 10px"
                        on-click={() => this.detailRoute('recheck', row.id)}
                      >
                        复审
                      </el-button>
                    </span>
                  )}
                  {this.curTab !== 'APPROVED' && (
                    <el-button type="text" size="medium" on-click={() => this.detailRoute('check', row.id)}>
                      审核
                    </el-button>
                  )}
                  <el-button type="text" size="medium" on-click={() => this.openDialog('logs', row.id)}>
                    日志
                  </el-button>
                </div>
              );
            },
          },
        ],
      };
    },
    async created() {
      this.tabArr = await useDictionary('APPRST');
      this.curTab = Object.values(this.tabArr)[0].value;
    },
    methods: {
      pageRefresh,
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
          default:
            break;
        }
        this.$set(this.dialogData, 'dialogVisible', true);
      },
    },
  };
</script>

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
</style>
