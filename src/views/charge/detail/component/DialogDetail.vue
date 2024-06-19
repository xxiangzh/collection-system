<template>
  <div>
    <el-dialog
      width="1100px"
      :title="dialogData.title"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogData.show"
      @close="$emit('input', false)"
      append-to-body
    >
      <div class="table-container reset-style">
        <elm-table
          ref="table"
          class="mb-10"
          v-loading="isLoading"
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
      <span slot="footer" class="dialog-footer">
        <el-button @click="$emit('input', false)">取消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';

  export default {
    name: 'DialogForm',
    props: {
      dialogData: {
        default: () => ({}),
      },
    },
    async created() {
      try {
        this.isLoading = true;
        const { productDetails } = await this.getlogsData({
          params: { serialNo: this.dialogData.data.no },
          typeName: 'charge-detail',
        });
        const _tableDataObj = {};
        productDetails.forEach((item) => {
          const _obj = _tableDataObj[item.productId] || { amount: 0, penal: 0, totalAmount: 0, children: [] };
          const { amount, penal, totalAmount, productName, productCode } = item;
          _tableDataObj[item.productId] = {
            productName,
            productCode,
            amount: this.Big(_obj.amount).plus(amount).toNumber().toFixed(2),
            penal: this.Big(_obj.penal).plus(penal).toNumber().toFixed(2),
            totalAmount: this.Big(_obj.totalAmount).plus(totalAmount).toNumber().toFixed(2),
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
      } finally {
        this.isLoading = false;
      }
    },
    data() {
      return {
        isLoading: false,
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
            prop: 'amount',
            width: 100,
            showOverflowTooltip: true,
          },
          {
            label: '违约金',
            prop: 'penal',
            width: 100,
            showOverflowTooltip: true,
          },
          {
            label: '应收金额',
            prop: 'totalAmount',
            width: 100,
            showOverflowTooltip: true,
          },
        ],

        currentRow: {
          children: [],
        },
        columnsDetail: [
          // {
          //   label: '收费项',
          //   prop: 'productName',
          //   showOverflowTooltip: true,
          // },
          {
            label: '业务类型',
            prop: 'businessType',
            showOverflowTooltip: true,
          },
          {
            label: '应收月份',
            prop: 'receivableMonth',
            showOverflowTooltip: true,
            render: (h, { row }) => (
              <div>{row.businessCode === 200101 || row.businessCode === 200201 ? '-' : row.receivableMonth}</div>
            ),
          },
          {
            label: '基本费',
            prop: 'amount',
            showOverflowTooltip: true,
          },
          {
            label: '违约金',
            prop: 'penal',
            showOverflowTooltip: true,
          },
          {
            label: '已收金额',
            prop: 'totalAmount',
            showOverflowTooltip: true,
          },
        ],
      };
    },
    methods: {
      ...mapActions('logs', ['getlogsData']),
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

    .table-right {
      width: calc(100% - 420px);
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
