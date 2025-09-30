<template>
  <div class="table" v-loading="isLoading">
    <elm-vxe-table
      border
      @pageChange="getTableData"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      :span-method="objectSpanMethod"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common.js';
  import { COLUMNS, sendThis } from '../constant/columns';

  export default {
    name: 'PageTable',
    computed: {
      ...mapState({
        total: (state) => state.table.total,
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
        tableData: [],
      };
    },
    watch: {
      '$store.state.table.tableData': {
        handler(val) {
          this.tableData = [];

          val.forEach((detail) => {
            const { configDetailList } = detail;
            const rowIndex = this.tableData.length;
            let span = 0;

            configDetailList.forEach((i) => {
              if (i.clearType === '1' || i.clearType === '12') {
                span += 2;
                this.tableData.push({ conditionType: 'month', rowspan: 2, rowRowspan: 0, ...i, ...detail });
                this.tableData.push({ conditionType: 'fee', rowspan: 0, rowRowspan: 0, ...i, ...detail });
              } else if (i.clearType === '3') {
                span += 2;
                this.tableData.push({ conditionType: 'orderDate', rowspan: 2, rowRowspan: 0, ...i, ...detail });
                this.tableData.push({ conditionType: 'orderAmount', rowspan: 0, rowRowspan: 0, ...i, ...detail });
              } else {
                span += 1;
                this.tableData.push({ conditionType: 'fee', rowspan: 1, rowRowspan: 0, ...i, ...detail });
              }
            });
            this.tableData[rowIndex].rowRowspan = span;
          });
        },
      },
    },
    mounted() {
      sendThis(this);
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      ...mapActions('deletes', ['deleteData']),
      ...mapActions('updates', ['updateData']),

      objectSpanMethod({ row, column }) {
        if (['conditionType', 'billMonthRange', 'billMonth'].includes(column.property)) {
          return;
        }
        if (['clearType', 'clearRate', 'rewardRate', 'projectName'].includes(column.property)) {
          return {
            rowspan: row.rowspan,
            colspan: 1,
          };
        }
        if (
          [
            'bizTypeText',
            'clearCode',
            'billType',
            'clearName',
            'operation',
            'withdrawRate',
            'enabledTime',
            'disabledTime',
          ].includes(column.property)
        ) {
          return {
            rowspan: row.rowRowspan,
            colspan: 1,
          };
        }
      },
    },
  };
</script>
