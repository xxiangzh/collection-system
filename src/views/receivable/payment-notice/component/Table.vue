<!--
 * @Author: your name
 * @Date: 2021-12-01 17:57:32
 * @LastEditTime: 2021-12-23 18:16:24
 * @LastEditors: your name
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \elm-secondaryg:\project\PC\collection-system\src\views\receivable\payment-notice\component\Table.vue
-->
<template>
  <div class="table" v-loading="isLoading">
    <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      已缴费通知单 <span>{{ statistData.payCount || 0 }}</span> 条，已缴费<span> {{ statistData.payAmount }}</span>
      元，未缴费通知单 <span>{{ statistData.unPayCount || 0 }}</span> 条，未缴费<span> {{ statistData.unPayAmount }}</span>
      元，
    </div>
    <elm-table
      border
      @pageChange="getTableList"
      :columns="columns"
      :data="tableData"
      :total="total"
      max-height="540px"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common.js';
  import { COLUMNS } from '../constant/columns';

  export default {
    name: 'PageTable',
    computed: {
      ...mapState({
        total: (state) => state.table.total,
        tableData: (state) => state.table.tableData,
        statistData: (state) => ({
          payAmount: state.statistics.statistData?.payAmount || 0,
          payCount: state.statistics.statistData?.payCount || 0,
          unPayAmount: state.statistics.statistData?.unPayAmount || 0,
          unPayCount: state.statistics.statistData?.unPayCount || 0,
        }),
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
    data() {
      return {
        columns: COLUMNS,
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      ...mapActions('statistics', ['getStatisticData']),
      getTableList() {
        this.getTableData();
      },
    },
  };
</script>
