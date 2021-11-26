<template>
  <div>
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
  import CommonApi from '@/views/contract/service/api';
  import { SET_QUERY } from '@/store/mutation-types/common';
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
    methods: {
      pageRefresh,
      detailRoute(type, id) {
        this.$router.push({
          path: `${this.$route.path}/detail/${type}/${id}`,
        });
      },
      // 打开弹窗，日志
      async openDialog(type, id) {
        const typeData = {
          logs: {
            curDialogTitle: '操作日志',
            columns: LOGS_COLUMNS,
          },
        };
        const { data } = await CommonApi.baseApi({ id }, type);
        this.dialogData = {
          tableData: data,
          ...typeData[type],
        };
        this.$set(this.dialogData, 'dialogVisible', true);
      },
    },
  };
</script>
