<template>
  <div class="table" v-loading="isLoading">
    <elm-table
      border
      @pageChange="getTableList"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      :max-height="tableHeight"
      :row-class-name="tableRowClassName"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common.js';
  import columnsObj from '../constant/columns';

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
      tableHeight() {
        return this.$store.state.table.isExpand ? '540px' : '588px';
      },
    },
    mounted() {
      columnsObj.sendThis(this);
    },
    data() {
      return {
        columns: columnsObj.columns,
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      getTableList() {
        this.getTableData();
      },
      tableRowClassName({ row }) {
        if (row.isValid === false && this.Big(row.amount || 0).gt(0)) {
          return 'table-row-blue';
        }
        return '';
      },
    },
  };
</script>
<style lang="scss" scoped>
  ::v-deep .table-row-blue {
    background-color: #eaf1fb;
  }
</style>
