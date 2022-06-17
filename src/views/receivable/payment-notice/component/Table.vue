<template>
  <div class="table" v-loading="isLoading">
    <!-- <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      已缴费通知单 <span>{{ statistData.payCount || 0 }}</span> 条，已缴费<span> {{ statistData.payAmount }}</span>
      元，未缴费通知单 <span>{{ statistData.unPayCount || 0 }}</span> 条，未缴费<span> {{ statistData.unPayAmount }}</span>
      元，
    </div> -->
    <elm-table
      border
      @pageChange="getTableList"
      :columns="columns"
      :data="tableData"
      :total="total"
      :max-height="tableHeight"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { fetch } from '../service/interactors';
  import { SET_QUERY } from '@/store/mutation-types/common.js';
  import columnsObj from '../constant/columns';

  export default {
    name: 'PageTable',
    computed: {
      ...mapState({
        total: (state) => state.table.total,
        tableData: (state) => state.table.tableData,
        // statistData: (state) => ({
        //   payAmount: state.statistics.statistData?.payAmount || 0,
        //   payCount: state.statistics.statistData?.payCount || 0,
        //   unPayAmount: state.statistics.statistData?.unPayAmount || 0,
        //   unPayCount: state.statistics.statistData?.unPayCount || 0,
        // }),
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
        return this.$store.state.table.isExpand ? '610px' : '660px';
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
      async paymentNoticePushFn(row) {
        await fetch({ no: row.paymentNoticeNo }, 'paymentNoticePush');
        this.$message.success('推送成功');
      },
    },
  };
</script>
