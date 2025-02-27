<template>
  <div>
    <div class="table" v-loading="isLoading">
      <!-- <div class="sub-descript">
        <svg-icon name="warning"></svg-icon>
        {{ curContract }} <span>{{ total }}</span> 条
      </div> -->
      <ApproveAlert
        v-if="$route.meta.typeName === 'contract-multi'"
        :codes="['CONTRACT_SUBMIT', 'CONTRACT_MODIFY']"
      ></ApproveAlert>
      <elm-vxe-table
        border
        @pageChange="getTableData"
        :columns="columns"
        :data="tableData"
        :total="total"
        :listQuery.sync="params"
        :queryParams="GLOBAL.queryField"
        :highlight-current-row="false"
        ref="tableRef"
        class="myTable"
        :max-height="tableHeight"
      />
    </div>

    <el-dialog
      :title="dialogData.curDialogTitle"
      lock-scroll
      class="normal-dialog"
      width="1000px"
      :visible.sync="dialogData.dialogVisible"
    >
      <elm-vxe-table
        border
        max-height="400"
        :columns="dialogData.columns"
        :data="dialogData.tableData"
        :highlight-current-row="true"
      />
    </el-dialog>

    <el-dialog
      title="合同终止"
      lock-scroll
      class="normal-dialog"
      width="500px"
      :visible.sync="dialogDataTerminate.dialogVisible"
      @close="dialogDataTerminate.ref.resetFields()"
    >
      <elm-form
        :ref-obj.sync="dialogDataTerminate.ref"
        :data="dialogDataTerminate.data"
        :field-list="dialogDataTerminate.fieldList"
        :rules="{}"
        label-width="120px"
      />
      <span slot="footer" class="flex-center">
        <el-button type="primary" @click="terminate">确认</el-button>
        <el-button
          @click="
            dialogDataTerminate.ref.resetFields();
            dialogDataTerminate.dialogVisible = false;
          "
          >取 消</el-button
        >
      </span>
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
      tableHeight() {
        return this.$store.state.table.isExpand ? '532px' : '580px';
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
        dialogDataTerminate: {
          data: {
            startDate: '',
            terminateDate: '',
          },
          dialogVisible: false,
          fieldList: [
            {
              label: '合同开始日期',
              value: 'startDate',
              type: 'date',
              required: true,
              el: {
                disabled: true,
                valueFormat: 'yyyy-MM-dd',
              },
            },
            {
              label: '选择终止日期',
              value: 'terminateDate',
              type: 'date',
              required: true,
              el: {
                valueFormat: 'yyyy-MM-dd HH:mm:ss',
                clearable: false,
                'picker-options': {
                  disabledDate: (time) => time.getTime() < new Date(this.dialogDataTerminate.data.startDate).getTime(),
                },
              },
            },
          ],
        },
        columns: [
          ...COLUMNS,
          {
            label: '操作',
            width: 342,
            fixed: 'right',
            render: (h, { row }) => {
              const BTN_ARR = {
                detail: (
                  <el-button type="text" size="medium" on-click={() => this.detailRoute('detail', row)}>
                    查看
                  </el-button>
                ),
                download: (
                  <el-button
                    type="text"
                    size="medium"
                    disabled={
                      !(row.checkStatus === 'NOAPPROVE' && (row.contractStatus === 'NEW' || row.contractStatus === 'NOSUBMIT'))
                    }
                    on-click={() => this.downloadFee(row)}
                  >
                    下载费用清单模板
                  </el-button>
                ),
                import: (
                  <el-upload
                    style="display: inline-block; margin-left: 10px"
                    action="#"
                    http-request={({ file }) => this.handleUpload(file, row)}
                    show-file-list={false}
                  >
                    <el-button
                      type="text"
                      disabled={
                        !(row.checkStatus === 'NOAPPROVE' && (row.contractStatus === 'NEW' || row.contractStatus === 'NOSUBMIT'))
                      }
                    >
                      初始化费用清单
                    </el-button>
                  </el-upload>
                ),
                update: (
                  <el-button
                    type="text"
                    size="medium"
                    disabled={
                      !(row.checkStatus === 'NOAPPROVE' && (row.contractStatus === 'NEW' || row.contractStatus === 'NOSUBMIT'))
                    }
                    on-click={() => this.detailRoute('update', row)}
                  >
                    修改
                  </el-button>
                ),
                change: (
                  <el-button
                    disabled={row.checkStatus === 'NOAPPROVE' || row.contractStatus === 'TERMINATED'}
                    type="text"
                    size="medium"
                    on-click={() => this.detailRoute('modify', row)}
                  >
                    变更
                  </el-button>
                ),
                renewal: (
                  <el-button
                    type="text"
                    disabled={!row.isRenewAble}
                    size="medium"
                    on-click={() => this.detailRoute('renew', row)}
                  >
                    续签
                  </el-button>
                ),
                end: (
                  <el-button
                    type="text"
                    size="medium"
                    disabled={
                      row.contractStatus === 'TERMINATED' ||
                      (row.checkStatus === 'NOAPPROVE' && row.contractStatus === 'RENEW') ||
                      (row.checkStatus === 'NOAPPROVE' && row.contractStatus === 'MODIFIED')
                    }
                    on-click={() => {
                      this.dialogDataTerminate = {
                        ...this.dialogDataTerminate,
                        data: {
                          ...this.dialogDataTerminate.data,
                          ...row,
                        },
                        dialogVisible: true,
                      };
                      this.$nextTick(() => {
                        this.dialogDataTerminate.ref.clearValidate();
                      });
                    }}
                  >
                    终止
                  </el-button>
                ),
                log: (
                  <el-button type="text" size="medium" on-click={() => this.openDialog('logs', row)}>
                    日志
                  </el-button>
                ),
                history: (
                  <el-button type="text" size="medium" on-click={() => this.openDialog('revisions', row)}>
                    历史版本
                  </el-button>
                ),
                delete: (
                  <el-button
                    type="text"
                    size="medium"
                    disabled={
                      !(row.checkStatus === 'NOAPPROVE' && (row.contractStatus === 'NEW' || row.contractStatus === 'NOSUBMIT'))
                    }
                    on-click={() => this.del(row)}
                  >
                    删除
                  </el-button>
                ),
              };
              const SHOW_BTN_ARR = this.getPermissionBtn(Object.keys(BTN_ARR).filter((i) => BTN_ARR[i]));
              return this.TableHandleMore(h, { ...BTN_ARR }, ['rec', ...SHOW_BTN_ARR], 4);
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
      ...mapActions('upload', ['upload', 'exportTemplate']),

      // 路由跳转
      detailRoute(type, row) {
        this.$router.push({
          path: `${this.$route.path}/detail/${type}/${row.contractId}`,
        });
        this.$nextTick(() => {
          this.dialogData.dialogVisible = false;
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
      async terminate() {
        this.dialogDataTerminate.ref.validate(async (valid) => {
          if (valid) {
            this.$confirm(`确定要提前终止合同？终止后不可撤回。`, '终止合同', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              customClass: 'danger-msg',
              center: true,
              beforeClose: async (act, instance, done) => {
                if (act === 'confirm') {
                  instance.confirmButtonLoading = true;
                  try {
                    await CommonApi.baseApi(this.dialogDataTerminate.data, 'terminate');
                    useSearch(this.params);
                    done();
                    instance.confirmButtonLoading = false;
                    this.dialogDataTerminate.dialogVisible = false;
                  } catch (error) {
                    instance.confirmButtonLoading = false;
                  }
                } else {
                  done();
                  instance.confirmButtonLoading = false;
                }
              },
            });
          }
        });
      },
      async del(row) {
        await this.deleteData({ data: { contractId: row.contractId }, text: '是否确认删除该合同？删除后不可找回。' });
        this.getStatisticData();
      },
      async dataRec(row) {
        try {
          await CommonApi.baseApi({ contractId: row.contractId }, 'dataRec');
          this.$message.success('操作成功');
        } catch (error) {
          console.log(error);
        }
      },
      async downloadFee(row) {
        await this.exportTemplate({
          contractId: row.contractId,
          terminateDate: row.endDate,
          typeName: 'contract-manage',
        });
      },
      async handleUpload(file, row) {
        await this.upload({
          file,
          contractId: row.contractId,
          terminateDate: row.endDate,
          typeName: 'contract-manage',
        });
        await this.$store.dispatch(`table/getTableData`);
        this.detailRoute('detail', row);
      },
    },
  };
</script>
<style lang="scss" scoped>
  ::v-deep .el-dropdown-link {
    cursor: pointer;
    color: $--color-primary;
  }
  ::v-deep .el-icon-arrow-down {
    font-size: 12px;
  }
</style>
