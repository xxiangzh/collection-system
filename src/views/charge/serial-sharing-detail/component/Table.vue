<template>
  <div class="table" v-loading="isLoading">
    <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      支付金额 <span>{{ statistData.payAmount }}</span> 分账金额 <span>{{ statistData.sharingAmount }}</span>
    </div>
    <elm-vxe-table
      border
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      :max-height="tableHeight"
      @pageChange="getTableData"
      @selection-change="handleSelect"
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
        tableData: (state) => state.table.tableData,
        isLoading: (state) => state.common.isLoading,
        statistData: (state) => state.statistics.statistData,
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
        columns: [...COLUMNS],
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      handleSelect(rows) {
        this.$emit('select', rows);
      },
    },
  };
</script>
<style lang="scss"></style>
