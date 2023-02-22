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
      @pageChange="getTableData"
      @selection-change="(val) => this.$emit('action', 'checked', val)"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common';
  import columnsObj from '../constant/columns';

  export default {
    name: 'PageTable',
    computed: {
      ...mapState({
        total: (state) => state.table.total,
        tableData: (state) =>
          state.table.tableData.map((item) => {
            item.showNumber = false;
            return item;
          }),
        isLoading: (state) => state.common.isLoading,
        keywords: (state) => state.common.keywords,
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
    mounted() {
      columnsObj.sendThis(this);
    },
    data() {
      return {
        // tableData: [
        //   {
        //     customerName: '城里',
        //   },
        // ],
        columns: columnsObj.COLUMNS,
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      ...mapActions('selects', ['getSelectData']),
      tableRowClassName({ row }) {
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
            chargeObjectId: row.chargeObjectId,
            chargeObjectType: row.chargeObjectType,
            customerId: row.customerId,
            customerType: row.customerType,
            projectId: this.params.projectId || this.keywords.projectId,
          },
        });
        this.$set(row, 'table', [data] ?? []);
        this.$set(row, 'show', true);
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
