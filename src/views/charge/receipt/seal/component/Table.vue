<template>
  <div class="table">
    <div style="margin-bottom: 10px">
      <el-button type="primary" v-permission="'CREATE'" @click="$emit('action', 'add')">+ 新增印章</el-button>
    </div>
    <elm-table
      v-loading="isLoading"
      border
      @pageChange="getTableData"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      max-height="600px"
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
            width: 150,
            prop: 'name',
            fixed: 'right',
            render: (h, { row }) => {
              return (
                <div>
                  <el-button
                    type="text"
                    size="medium"
                    {...this.directives.detail}
                    on-click={() => this.$emit('action', 'detail', row)}
                  >
                    详情
                  </el-button>
                  <el-button
                    type="text"
                    size="medium"
                    {...this.directives.update}
                    on-click={() => this.$emit('action', 'update', row)}
                  >
                    编辑
                  </el-button>
                  <el-button
                    type="text"
                    size="medium"
                    {...this.directives.delete}
                    on-click={() => this.$emit('action', 'del', row)}
                  >
                    删除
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
    },
  };
</script>
