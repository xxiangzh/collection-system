<template>
  <div class="table">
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
      :max-height="tableHeight"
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
      tableHeight() {
        return this.$store.state.table.isExpand ? '585px' : '633px';
      },
    },
    data() {
      return {
        columns: [
          ...COLUMNS.slice(0, 3),
          {
            label: '业务单据号',
            prop: 'serialNo',
            showOverflowTooltip: true,
            render: (h, { row }) => {
              return (
                <el-button type="text" size="medium" on-click={() => this.$emit('action', 'serialNo', row)}>
                  {row.serialNo}
                </el-button>
              );
            },
          },
          ...COLUMNS.slice(3),
          // {
          //   label: '操作',
          //   width: 150,
          //   prop: 'name',
          //   fixed: 'right',
          //   render: (h, { row }) => {
          //     return (
          //       <div>
          //         <el-button
          //           type="text"
          //           size="medium"
          //           {...this.directives.print}
          //           on-click={() => this.$emit('action', 'print', row)}
          //         >
          //           打印
          //         </el-button>
          //         <el-button
          //           type="text"
          //           size="medium"
          //           {...this.directives.delete}
          //           disabled={!row.isEnabled}
          //           on-click={() => this.$emit('action', 'delete', row)}
          //         >
          //           作废
          //         </el-button>
          //       </div>
          //     );
          //   },
          // },
        ],
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
    },
  };
</script>
