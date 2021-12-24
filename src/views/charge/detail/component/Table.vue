<template>
  <div class="table" v-loading="isLoading">
    <elm-table
      border
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      max-height="540px"
      @pageChange="getTableData"
      @selection-change="(val) => this.$emit('action', 'checked', val)"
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
    mounted() {
      columnsObj.sendThis(this);
    },
    data() {
      return {
        // tableData: [
        //   {
        //     customerName: '城里',
        //   },
        // ],
        columns: columnsObj.COLUMNS,
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
    },
  };
</script>
