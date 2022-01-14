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
        columns: [
          ...COLUMNS,
          // 操作
          {
            label: '操作',
            width: 150,
            fixed: 'right',
            render: (h, { row }) => {
              return (
                // <el-button type="text" size="medium" on-click={() => this.$emit('action', 'preview', row)}>
                //   预览
                // </el-button>
                <div>
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'print', row)}>
                    打印
                  </el-button>
                </div>
              );
            },
          },
        ],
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
