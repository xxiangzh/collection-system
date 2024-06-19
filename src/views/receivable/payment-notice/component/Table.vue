<template>
  <div class="table" v-loading="isLoading">
    <elm-vxe-table
      border
      :columns="columns"
      :data="tableData"
      :total="total"
      :max-height="tableHeight"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      row-key="paymentNoticeNo"
      @pageChange="getTableList"
      @selection-change="handleSelectionChange"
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
        keywords: (state) => state.common.keywords,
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
      async paymentNoticePushFn(row) {
        await fetch({ no: row.paymentNoticeNo }, 'paymentNoticePush');
        this.$message.success('推送成功');
      },
      handleSelectionChange(rows) {
        this.$emit('action', 'checked', {
          selectData: rows,
          isAll: this.tableData.length === rows.length,
          params: this.tableData.length === rows.length ? this.keywords : undefined,
        });
      },
    },
  };
</script>
