<template>
  <div class="detail-table" v-loading="isLoading">
    <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      实收金额 <span>{{ statistData.amount }}</span> 退款金额 <span>{{ statistData.refundAmount }}</span>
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
      :row-class-name="tableRowClassName"
      @pageChange="pageChange"
    />
  </div>
</template>

<script lang="jsx">
  import { mapState } from 'vuex';
  import columnsObj from '../constant/columns';
  import tableSelectMixins from '@/mixins/tableSelectMixins';

  export default {
    name: 'PageTable',
    mixins: [tableSelectMixins],
    computed: {
      tableHeight() {
        return this.$store.state.table.isExpand ? '585px' : '633px';
      },
      ...mapState({
        statistData: (state) => state.statistics.statistData,
      }),
    },
    mounted() {
      columnsObj.sendThis(this);
    },
    data() {
      return {
        columns: columnsObj.COLUMNS,
      };
    },
    methods: {
      tableRowClassName({ row }) {
        if (row.isRed) {
          return 'table-row-red';
        }
        return '';
      },
    },
  };
</script>
<style lang="scss">
  .detail-table {
    .table-row-red {
      background-color: #fff1f4;
    }
  }
</style>
