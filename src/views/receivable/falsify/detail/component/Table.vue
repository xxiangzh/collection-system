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
      :max-height="tableHeight"
      @pageChange="getTableList"
      @selection-change="selectChange"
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
        return this.$store.state.table.isExpand ? '585px' : '633px';
      },
    },
    data() {
      return {
        columns: columnsObj.COLUMNS,
      };
    },
    mounted() {
      columnsObj.sendThis(this);
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      getTableList() {
        this.getTableData();
      },
      selectChange(selection) {
        const params = {};
        if (selection.length === this.total) {
          params.isFullExport = true;
          params.isFullReduction = true;
          params.exportSearchCondition = this.$store.state.common.keywords;
        } else {
          params.isFullExport = false;
          params.isFullReduction = false;
          params.penalIdList = selection.map((item) => item.penalId);
          params.penalCodeList = selection.map((item) => item.penalCode);
        }
        params.isSelected = selection.length > 0;
        this.$emit('action', 'checked', params);
      },
    },
  };
</script>
