<template>
  <el-dialog :title="dialogData.title" lock-scroll class="normal-dialog arrearage" :visible.sync="dialogData.show">
    <div style="margin-top: -5px; margin-bottom: 15px"
      >{{ dialogData.title }}(元)：<span style="color: #2d73da">{{ dialogData.data[dialogData.type] }}</span></div
    >
    <elm-table
      border
      @pageChange="getTableList"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      :row-class-name="tableRowClassName"
    />
  </el-dialog>
</template>

<script lang="jsx">
  import { QUERY_DATA } from '@/store/Enums';
  import { COLUMNS_TABLE, COLUMNS_TABLE_AMOUNT } from '../constant/columns';
  import Api from '../service/api';

  export default {
    name: 'DialogTable',
    props: ['dialogData'],
    data() {
      return {
        columns: [],
        tableData: [],
        total: 0,
        params: QUERY_DATA,
      };
    },
    watch: {
      'dialogData.show': {
        handler(val) {
          if (val) {
            this.getTableList();
            switch (this.dialogData.type) {
              case 'pastOwingAmount':
              case 'currentMonthOwingAmount':
                this.columns = COLUMNS_TABLE_AMOUNT;
                break;
              default:
                this.columns = COLUMNS_TABLE;
                break;
            }
          } else {
            // 关闭时初始化
            this.tableData = [];
          }
        },
      },
    },
    methods: {
      tableRowClassName({ row }) {
        if (row?.className) return row.className;
      },
      async getTableList() {
        const { data } = await Api.baseApi({ ...this.dialogData.data }, this.dialogData.type);
        function isHistroyDate(date, type) {
          const curDate = {
            year: new Date().getFullYear(),
            month: new Date().getMonth(),
          };
          const itemDate = {
            year: new Date(date).getFullYear(),
            month: new Date(date).getMonth(),
          };
          let final;
          switch (type) {
            case 'receiveAmount':
              final = Boolean(
                itemDate.year < curDate.year || (itemDate.year === curDate.year && !(itemDate.month > curDate.month))
              );
              break;
            case 'pastOwingAmount':
              final = Boolean(itemDate.year === curDate.year && itemDate.month < curDate.month);
              break;
            case 'currentMonthOwingAmount':
              final = Boolean(itemDate.year === curDate.year && itemDate.month === curDate.month);
              break;
            default:
              break;
          }
          return final;
        }
        switch (this.dialogData.type) {
          case 'receiveAmount': // 应收总额
          case 'pastOwingAmount': // 往月欠费
          case 'currentMonthOwingAmount': // 本月欠费
            this.tableData =
              data.overViewListVOS.map((item) => {
                return {
                  ...item,
                  className: isHistroyDate(item.startDate, this.dialogData.type) ? 'highlight-row' : '',
                };
              }) ?? [];
            break;

          default:
            this.tableData = data.overViewListVOS ?? [];
            break;
        }
      },
    },
  };
</script>
<style lang="scss" scoped>
  ::v-deep .highlight-row {
    background: #e9f0fc !important;
  }
</style>
