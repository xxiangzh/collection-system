<template>
  <div class="table">
    <div style="margin-bottom: 10px">
      <el-button type="primary" icon="el-icon-plus" v-permission="'CREATE'" @click="$emit('action', 'add')">新建印章</el-button>
    </div>
    <elm-vxe-table
      v-loading="isLoading"
      border
      @pageChange="getTableData"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      max-height="590px"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common';
  import { COLUMNS } from '../constant/columns';

  export default {
    name: 'PageTable',
    computed: {
      ...mapState({
        total: (state) => state.table.total,
        isLoading: (state) => state.common.isLoading,
        tableData: (state) => state.table.tableData,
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
          ...COLUMNS,
          // {
          //   label: '印章附件',
          //   showOverflowTooltip: true,
          //   render: (h, { row }) => {
          //     return (
          //       <el-button type="text" size="medium" on-click={() => this.$emit('action', 'detail', row)}>
          //         查看详情
          //       </el-button>
          //     );
          //   },
          // },
          // ...COLUMNS.slice(2),
          {
            label: '操作',
            width: 140,
            prop: 'name',
            fixed: 'right',
            render: (h, { row }) => {
              const BTN_ARR = {
                detail: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'detail', row)}>
                    详情
                  </el-button>
                ),
                update: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'update', row)}>
                    修改
                  </el-button>
                ),
                delete: (
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'del', row)}>
                    删除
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
    },
  };
</script>
