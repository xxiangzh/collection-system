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
  import { SET_QUERY } from '@/store/mutation-types/common.js';
  import { hasPermission } from '@/directives/button.js';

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
            label: '平账组织名称',
            minWidth: 140,
            prop: 'projectName',
            showOverflowTooltip: true,
          },
          {
            label: '本方账户名称',
            minWidth: 150,
            prop: 'accountName',
            showOverflowTooltip: true,
          },
          {
            label: '本方账号',
            minWidth: 180,
            prop: 'accountNo',
            showOverflowTooltip: true,
          },
          {
            label: '对方账户名称',
            minWidth: 150,
            prop: 'oppAccountName',
            showOverflowTooltip: true,
          },
          {
            label: '对方账号',
            minWidth: 180,
            prop: 'oppAccountNo',
            showOverflowTooltip: true,
          },
          {
            label: '费用类别',
            minWidth: 120,
            prop: 'subjname',
            showOverflowTooltip: true,
          },
          {
            label: '交易类型',
            minWidth: 100,
            prop: 'fundTranTypeText',
            showOverflowTooltip: true,
          },
          {
            label: '创建时间',
            minWidth: 160,
            prop: 'createTime',
            showOverflowTooltip: true,
          },
          {
            label: '创建人',
            prop: 'createBy',
            showOverflowTooltip: true,
            minWidth: 120,
          },
          {
            label: '状态',
            minWidth: 100,
            render: (h, { row }) => {
              return (
                <div>
                  <el-switch
                    value={!!row.isEnabled}
                    disabled={!hasPermission('ENABLE')}
                    onChange={(v) => this.handleUpdateRow(v, row)}
                  ></el-switch>
                </div>
              );
            },
          },
          {
            label: '操作',
            width: 150,
            fixed: 'right',
            render: (h, { row }) => {
              const BTN_ARR = {
                detail: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'detail', row)}>
                    详情
                  </el-button>
                ),
                update: (
                  <el-button
                    type="text"
                    size="medium"
                    disabled={row.state === 1}
                    on-click={() => this.$emit('action', 'edit', row)}
                  >
                    修改
                  </el-button>
                ),
                log: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'logs', row)}>
                    日志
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
      ...mapActions('isEnable', ['enableData']),
      getTableList() {
        this.getTableData();
      },
      handleClick(name) {
        this.$emit('action', name);
      },
      async handleUpdateRow(_, row) {
        this.$confirm(`是否确定${row.isEnabled ? '禁用' : '启用'}？`, '提示', {
          customClass: 'danger-msg',
          center: true,
        }).then(async () => {
          this.enableData({
            params: {
              isEnabled: !row.isEnabled,
              id: row.id,
            },
            message: row.isEnabled ? '禁用成功' : '启用成功',
          });
        });
      },
    },
  };
</script>
<style lang="scss"></style>
