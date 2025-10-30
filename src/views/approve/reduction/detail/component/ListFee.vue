<template>
  <div class="table-container">
    <elm-table
      ref="table"
      class="table-left"
      border
      :columns="columns"
      :data="tableData"
      :highlight-current-row="true"
      :showPagination="false"
      :max-height="500"
      @row-click="(row) => (currentRow = row)"
    />
    <elm-table
      class="table-right"
      border
      :columns="columnsDetail"
      :data="currentRow.children"
      :highlight-current-row="false"
      :showPagination="false"
      :max-height="450"
    />
  </div>
</template>

<script lang="jsx">
  export default {
    props: {
      detailsInfo: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        currentRow: {
          children: [],
        },
        tableData: [],
        columns: [
          {
            label: '收费项',
            prop: 'productName',
            width: 200,
            showOverflowTooltip: true,
            render: (h, { row }) => {
              return <span>{`${row.productCode ? `(${row.productCode}) ` : ''}${row.productName}`}</span>;
            },
          },
          {
            label: '基本费',
            prop: 'baseAmount',
            showOverflowTooltip: true,
          },
          {
            label: '违约金',
            prop: 'penalAmount',
            showOverflowTooltip: true,
          },
          {
            label: '减免金额',
            prop: 'reduceAmount',
            showOverflowTooltip: true,
          },
        ],
        columnsDetail: [
          {
            label: '业务类型',
            prop: 'businessType',
            showOverflowTooltip: true,
          },
          {
            label: '应收月份',
            prop: 'receivableMonth',
            showOverflowTooltip: true,
          },
          {
            label: '基本费',
            prop: 'baseAmount',
            showOverflowTooltip: true,
          },
          {
            label: '违约金',
            prop: 'penalAmount',
            showOverflowTooltip: true,
          },
          {
            label: '减免金额',
            prop: 'reduceAmount',
            showOverflowTooltip: true,
          },
        ],
      };
    },
    watch: {
      detailsInfo: {
        handler(newVal) {
          if (newVal && newVal.productList) {
            const _tableDataObj = {};
            newVal.productList?.forEach((item) => {
              const _obj = _tableDataObj[item.productId] || { baseAmount: 0, penalAmount: 0, reduceAmount: 0, children: [] };
              const { baseAmount, penalAmount, reduceAmount, productName, productCode } = item;
              _tableDataObj[item.productId] = {
                productName,
                productCode,
                baseAmount: this.Big(_obj.baseAmount).plus(baseAmount).toNumber().toFixed(2),
                penalAmount: this.Big(_obj.penalAmount).plus(penalAmount).toNumber().toFixed(2),
                reduceAmount: this.Big(_obj.reduceAmount).plus(reduceAmount).toNumber().toFixed(2),
                children: [..._obj.children, item],
              };
            });
            this.tableData = Object.values(_tableDataObj);
            if (this.tableData.length > 0) {
              this.$nextTick(() => {
                this.currentRow = this.tableData[0];
                console.log(this.$refs.table.$refs.elmTable.setCurrentRow(this.currentRow));
              });
            }
          }
        },
        immediate: true,
        deep: true,
      },
    },
  };
</script>

<style scoped lang="scss">
  .table-container {
    display: flex;
    position: relative;
    border: 1px solid #eee;
    border-top: none;
    border-left: none;

    .table-left {
      width: 45%;
    }
    .table-right {
      width: 55%;
      padding: 10px;
      position: relative;
      background: #f9f9f9;
    }

    &::before,
    &::after,
    .table-right::before {
      content: '';
      display: block;
      position: absolute;
      left: 0;
      top: 0;
      background: #eee;
    }
    .table-right::before,
    &::before {
      width: 1px;
      height: 100%;
    }
    .table-right::before {
      left: -1px;
    }
    &::after {
      width: 100%;
      height: 1px;
    }
  }
</style>
