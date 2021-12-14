<template>
  <div class="table" v-loading="isLoading">
    <elm-table
      border
      @pageChange="getTableData"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common';
  import columnsObj from '../constant/columns';

  export default {
    name: 'PageTable',
    computed: {
      ...mapState({
        total: (state) => state.table.total,
        // tableData: (state) => state.table.tableData,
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
    mounted() {
      columnsObj.sendThis(this);
    },
    data() {
      return {
        tableData: [
          {
            projectName: '项目名称',
          },
        ],
        columns: columnsObj.COLUMNS,
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
    },
  };
</script>
