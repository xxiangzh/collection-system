<template>
  <div class="table" v-loading="isLoading">
    <elm-vxe-table
      border
      @pageChange="getTableList"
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
  import { ISENABLEDLIST } from '@/enums/commonEnum';
  import { SET_QUERY } from '@/store/mutation-types/common.js';
  import ElmBadge from '@/components/Elm-badge/index.vue';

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
          {
            label: '物业项目',
            prop: 'projectName',
            showOverflowTooltip: true,
          },
          {
            label: '通用收款码',
            render: (h, { row }) => {
              return (
                <el-button
                  type="text"
                  disabled={
                    (!row.billCode &&
                      !row.parkMonthCardCode &&
                      !row.parkTempCode &&
                      !row.exclusiveLotCode &&
                      !row.meterReadingCode) ||
                    !row.isEnabled
                  }
                  size="small"
                  onClick={() => this.$emit('action', 'code', { ...row, flag: 'general' })}
                >
                  点击查看
                </el-button>
              );
            },
          },
          {
            label: '账单码',
            render: (h, { row }) => {
              return (
                <div>
                  <el-switch
                    v-model={row.billCode}
                    disabled={!row.isEnabled}
                    onChange={(v) => this.handleUpdateRow(v, row)}
                  ></el-switch>
                </div>
                // <el-button
                //   type="text"
                //   size="small"
                //   style="margin-left: 15px;"
                //   disabled={!row.billCode || !row.isEnabled}
                //   onClick={() => {
                //     this.$emit('action', 'code', { ...row, flag: 'billCode' });
                //   }}
                // >
                //   下载
                // </el-button>
              );
            },
          },
          {
            label: '月卡码',
            render: (h, { row }) => {
              return (
                <div>
                  <el-switch
                    v-model={row.parkMonthCardCode}
                    disabled={!row.isEnabled}
                    onChange={(v) => this.handleUpdateRow(v, row)}
                  ></el-switch>
                </div>
                // <el-button
                //   type="text"
                //   size="small"
                //   style="margin-left: 15px;"
                //   disabled={!row.parkMonthCardCode || !row.isEnabled}
                //   onClick={() => {
                //     this.$emit('action', 'code', { ...row, flag: 'parkMonthCardCode' });
                //   }}
                // >
                //   下载
                // </el-button>
              );
            },
          },
          {
            label: '临停码',
            render: (h, { row }) => {
              return (
                <div>
                  <el-switch
                    v-model={row.parkTempCode}
                    disabled={!row.isEnabled}
                    onChange={(v) => this.handleUpdateRow(v, row)}
                  ></el-switch>
                </div>
                // <el-button
                //   type="text"
                //   size="small"
                //   style="margin-left: 15px;"
                //   disabled={!row.parkTempCode || !row.isEnabled}
                //   onClick={() => {
                //     console.log(column, 'column');
                //     this.$emit('action', 'code', { ...row, flag: 'parkTempCode' });
                //   }}
                // >
                //   下载
                // </el-button>
              );
            },
          },
          {
            label: '产权车位码',
            render: (h, { row }) => {
              return (
                <div>
                  <el-switch
                    v-model={row.exclusiveLotCode}
                    disabled={!row.isEnabled}
                    onChange={(v) => this.handleUpdateRow(v, row)}
                  ></el-switch>
                </div>
                // <el-button
                //   type="text"
                //   size="small"
                //   style="margin-left: 15px;"
                //   disabled={!row.exclusiveLotCode || !row.isEnabled}
                //   onClick={() => {
                //     this.$emit('action', 'code', { ...row, flag: 'exclusiveLotCode' });
                //   }}
                // >
                //   下载
                // </el-button>
              );
            },
          },
          {
            label: '业主抄表码',
            render: (h, { row }) => {
              return (
                <div>
                  <el-switch
                    v-model={row.meterReadingCode}
                    disabled={!row.isEnabled}
                    onChange={(v) => this.handleUpdateRow(v, row)}
                  ></el-switch>
                </div>
                // <el-button
                //   type="text"
                //   size="small"
                //   style="margin-left: 15px;"
                //   disabled={!row.meterReadingCode || !row.isEnabled}
                //   onClick={() => {
                //     this.$emit('action', 'code', { ...row, flag: 'meterReadingCode' });
                //   }}
                // >
                //   下载
                // </el-button>
              );
            },
          },
          {
            label: '创建人',
            prop: 'createBy',
            showOverflowTooltip: true,
          },
          {
            label: '创建时间',
            prop: 'createTime',
            showOverflowTooltip: true,
          },
          {
            label: '状态',
            render: (h, { row }) => {
              return <ElmBadge status={row.isEnabled ? 'success' : 'error'} text={ISENABLEDLIST[row.isEnabled]?.label} />;
            },
          },
          {
            label: '操作',
            width: 70,
            fixed: 'right',
            render: (h, { row }) => {
              const BTN_ARR = {
                update: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'edit', row)}>
                    修改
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
      // ...mapActions('statistics', ['getStatisticData']),
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      getTableList() {
        this.getTableData();
      },
      handleClick(name) {
        this.$emit('action', name);
      },
      async handleUpdateRow(flag, row) {
        await this.handleUpdate({ params: row });
      },
    },
  };
</script>
<style lang="scss">
  .table-row-style {
    background-color: red;
    color: violet;
    display: flex !important;
    justify-content: space-between !important;
  }
</style>
