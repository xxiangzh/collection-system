<template>
  <div class="table" v-loading="isLoading">
    <!-- <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      应收调整数量 <span>{{ total }}</span> 条， 应收调整金额<span> {{ statistData.totalAdjustAmount }}</span>
      元
    </div> -->
    <ApproveAlert :codes="['BASE_ADJUST_BY_HOUSE', 'BASE_ADJUST_BATCH']"></ApproveAlert>
    <elm-vxe-table
      border
      @pageChange="getTableList"
      :columns="columns"
      :data="showType === 'dialog' ? tTable : tableData"
      :total="showType === 'dialog' ? tTotal : total"
      :listQuery="showType === 'dialog' ? tParams : params"
      @update:listQuery="(val) => (showType === 'dialog' ? (tParams = val) : (params = val))"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      max-height="633px"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common.js';
  import { COLUMNS } from '../constant/columns';
  import dialogPageMixins from '@/mixins/dialogPageMixins';

  export default {
    name: 'PageTable',
    mixins: [dialogPageMixins],
    computed: {
      ...mapState({
        total: (state) => state.table.total,
        tableData: (state) => state.table.tableData,
        // statistData: (state) => ({
        //   totalAdjustAmount: state.statistics.statistData?.totalAdjustAmount || 0,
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
    },
    data() {
      return {
        columns: [
          ...COLUMNS,
          // {
          //   label: '操作',
          //   width: 150,
          //   prop: 'name',
          //   fixed: 'right',
          //   render: (h, { row }) => {
          //     return (
          //       <div>
          //         <el-button
          //           type="text"
          //           size="medium"
          //           disabled={row.adjustType === 'BONUSHEDGE'}
          //           on-click={() => this.$emit('action', 'edit', row)}
          //         >
          //           红冲
          //         </el-button>
          //       </div>
          //     );
          //   },
          // },
        ],
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      // ...mapActions('statistics', ['getStatisticData']),
      getTableList() {
        this?.showType === 'dialog' ? this.tPageChange() : this.getTableData();
      },
    },
  };
</script>
