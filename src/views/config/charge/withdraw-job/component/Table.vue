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
    created() {
      this.getTableList();
    },
    data() {
      return {
        columns: [
          {
            label: '支付渠道',
            prop: 'payChannelText',
            showOverflowTooltip: true,
          },
          {
            label: '账户名称',
            prop: 'name',
            showOverflowTooltip: true,
          },
          {
            label: '商户编号',
            prop: 'no',
            showOverflowTooltip: true,
          },
          {
            label: '自动提现时间',
            prop: 'jobTime',
            showOverflowTooltip: true,
            width: 110,
          },
          {
            label: '提现项目名称',
            prop: 'projectName',
            showOverflowTooltip: true,
            minWidth: 110,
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
            width: 160,
          },
          {
            label: '最后修改人',
            prop: 'updateBy',
            showOverflowTooltip: true,
          },
          {
            label: '最后修改时间',
            prop: 'updateTime',
            showOverflowTooltip: true,
            width: 160,
          },
          {
            label: '状态',
            render: (h, { row }) => {
              return <ElmBadge status={row.stateFlag === 0 ? 'success' : 'error'} text={row.stateFlag === 0 ? '启用' : '禁用'} />;
            },
          },
          {
            label: '操作',
            width: 100,
            fixed: 'right',
            render: (h, { row }) => {
              const BTN_ARR = {
                update: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'edit', row)}>
                    修改
                  </el-button>
                ),
                enable: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'enable', row)}>
                    {row.stateFlag === 0 ? '禁用' : '启用'}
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
      getTableList() {
        this.getTableData();
      },
    },
  };
</script>
<style lang="scss"></style>
