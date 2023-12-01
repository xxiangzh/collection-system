<template>
  <div>
    <el-dialog
      width="60%"
      :title="dialogData.title"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogData.show"
      @close="$emit('input', false)"
      append-to-body
    >
      <elm-table
        v-loading="isLoading"
        border
        :columns="columns"
        :data="tableData"
        :highlight-current-row="false"
        :showPagination="false"
        :max-height="500"
      />
    </el-dialog>
    <el-dialog top="17vh" title="收费项明细" lock-scroll class="normal-dialog" :visible.sync="dialogDetailVisible">
      <elm-table
        border
        :columns="columnsDetail"
        :data="currentRow.children"
        :highlight-current-row="false"
        :showPagination="false"
        :max-height="450"
      />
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
          const { amount, penal, totalAmount, productName } = item;
          _tableDataObj[item.productId] = {
            productName,
            amount: this.Big(_obj.amount).plus(amount).toNumber().toFixed(2),
            penal: this.Big(_obj.penal).plus(penal).toNumber().toFixed(2),
            totalAmount: this.Big(_obj.totalAmount).plus(totalAmount).toNumber().toFixed(2),
            children: [..._obj.children, item],
          };
        });
        this.tableData = Object.values(_tableDataObj);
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
            showOverflowTooltip: true,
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
            label: '应收金额',
            prop: 'totalAmount',
            showOverflowTooltip: true,
          },
          {
            label: '操作',
            width: 70,
            render: (h, { row }) => (
              <el-button
                type="text"
                onClick={() => {
                  this.dialogDetailVisible = true;
                  this.currentRow = row;
                }}
              >
                明细
              </el-button>
            ),
          },
        ],

        // 明细弹窗
        dialogDetailVisible: false,
        currentRow: {},
        columnsDetail: [
          {
            label: '收费项',
            prop: 'productName',
            showOverflowTooltip: true,
          },
          {
            label: '收款类型',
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
            label: '应收金额',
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

<style scoped></style>
