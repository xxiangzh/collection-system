<template>
  <div class="detail-table" v-loading="isLoading">
    <elm-table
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
  import columnsObj from '../constant/columns';
  import tableSelectMixins from '@/mixins/tableSelectMixins';

  export default {
    name: 'PageTable',
    mixins: [tableSelectMixins],
    computed: {
      tableHeight() {
        return this.$store.state.table.isExpand ? '585px' : '633px';
      },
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
    .el-table .table-row-red {
      background-color: #fff1f4;
    }
  }
</style>
