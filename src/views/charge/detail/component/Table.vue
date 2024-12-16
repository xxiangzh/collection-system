<template>
  <div class="detail-table" v-loading="isLoading">
    <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      实收金额 <span>{{ statistData.amount }}</span>
    </div>
    <elm-vxe-table
      border
      :columns="columns"
      :data="showType === 'dialog' ? tTable : tableData"
      :total="showType === 'dialog' ? tTotal : total"
      :listQuery="showType === 'dialog' ? tParams : params"
      @update:listQuery="(val) => (showType === 'dialog' ? (tParams = val) : (params = val))"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      :row-key="rowKey"
      :max-height="tableHeight"
      :row-class-name="tableRowClassName"
      @pageChange="pageChange"
      @sort-change="sortChange"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import columnsObj from '../constant/columns';
  import tableSelectMixins from '@/mixins/tableSelectMixins';
  import dialogPageMixins from '@/mixins/dialogPageMixins';

  export default {
    name: 'PageTable',
    mixins: [tableSelectMixins, dialogPageMixins],
    computed: {
      ...mapState({
        isLoading: (state) => state.common.isLoading,
        keywords: (state) => state.common.keywords,
        statistData: (state) => state.statistics.statistData,
      }),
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
        rowKey: 'id',
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      ...mapActions('selects', ['getSelectData']),
      tableRowClassName({ row }) {
        if (row.isValid === false && this.Big(row.amount || 0).gt(0)) {
          return 'table-row-blue';
        }
        if (row.isRed) {
          return 'table-row-red';
        }
        return '';
      },
      async getCustomerDetail(row) {
        const data = await this.getSelectData({
          apiName: 'getCustomerDetails',
          format: false,
          params: {
            id: row.customerId,
            type: row.customerType,
            projectId: this.params.projectId || this.keywords.projectId,
          },
        });

        this.$set(row, 'table', [data] ?? []);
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
<style lang="scss">
  .detail-table {
    .table-row-red {
      background-color: #fff1f4;
    }
    .table-row-blue {
      background-color: #eaf1fb;
    }
  }
</style>
