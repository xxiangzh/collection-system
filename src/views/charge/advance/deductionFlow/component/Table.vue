<template>
  <div class="table detail-table" v-loading="isLoading">
    <elm-table
      border
      @pageChange="getTableData"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      :row-class-name="tableRowClassName"
      :max-height="tableHeight"
      show-summary
      :summary-method="(param) => getSummaries(param, ['amount'])"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common';
  import { getSummaries } from '@/utils/util';
  import { COLUMNS } from '../constant/columns';

  export default {
    name: 'PageTable',
    computed: {
      ...mapState({
        total: (state) => state.table.total,
        tableData: (state) => state.table.tableData,
        isLoading: (state) => state.common.isLoading,
      }),
      // tableDataCopy() {
      //   return this.tableData.map((item) => {
      //     return {
      //       ...item,
      //       amount: item.amount > 0 ? -item.amount : item.amount,
      //     };
      //   });
      // },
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
        columns: COLUMNS,
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      getSummaries,
      tableRowClassName({ row }) {
        if (row.isRed) {
          return 'table-row-red';
        }
        return '';
      },
    },
  };
</script>

<style lang="scss">
  .detail-table {
    .el-table .table-row-red {
      background-color: #fff1f4;
    }
  }
</style>
