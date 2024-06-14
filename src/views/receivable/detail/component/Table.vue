<template>
  <div class="table" v-loading="isLoading">
    <!-- <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      应收明细 <span>{{ total || 0 }}</span> 条，应收金额<span> {{ statistData.totalReceivableAmount }}</span>
      元
    </div> -->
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
      :max-height="tableHeight"
      @sort-change="sortChange"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common.js';
  import { COLUMNS, sendObj } from '../constant/columns';
  import dialogPageMixins from '@/mixins/dialogPageMixins';

  export default {
    name: 'PageTable',
    mixins: [dialogPageMixins],
    computed: {
      ...mapState({
        total: (state) => state.table.total,
        tableData: (state) => state.table.tableData,
        // statistData: (state) => ({
        //   totalReceivableAmount: state.statistics.statistData?.totalReceivableAmount || 0,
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
        return this.$store.state.table.isExpand ? '617px' : '665px';
      },
    },
    created() {
      sendObj('vm', this);
    },
    data() {
      return {
        columns: [
          ...COLUMNS,
          // {
          //   label: '操作',
          //   width: 100,
          //   prop: 'name',
          //   fixed: 'right',
          //   render: (h, { row }) => {
          //     return (
          //       <div>
          //         <el-button type="text" size="medium" on-click={() => this.$emit('action', 'edit', row)}>
          //           应收调整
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
      sortChange({ order }) {
        const _OBJ = {
          ascending: 0,
          descending: 1,
          null: '',
        };
        this.params.orderBy = _OBJ[order];
        this.getTableData();
      },
    },
  };
</script>
