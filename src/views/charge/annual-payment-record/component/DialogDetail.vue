<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    :width="dialogData.width"
    append-to-body
  >
    <div class="title">
      <span>房产：{{ dialogData.houseInfo.projectName }}{{ dialogData.houseInfo.chargeObjectName }}</span>
      <span>客户名称：{{ dialogData.houseInfo.customerName }}</span>
    </div>
    <elm-table
      border
      :columns="columns"
      :data="tableData"
      :highlight-current-row="false"
      row-key="rowKey"
      :showPagination="false"
      :background="false"
      :max-height="600"
    />
    <div class="total">
      <span>总计：</span>
      <span>{{ dialogData.bill.totalAmount }}</span>
    </div>
  </el-dialog>
</template>

<script lang="jsx">
  export default {
    props: ['dialogData'],
    data() {
      return {
        dialogVisible: true,
        tableData: [],
      };
    },
    created() {
      console.log(this.dialogData);
      this.tableData = this.dialogData.bill.billDetails.reduce((res, detail) => {
        res.push(
          ...detail.billItems.map((item) => ({
            receivableMonth: detail.receivableMonth,
            ...item,
          }))
        );
        return res;
      }, []);
    },
    computed: {
      columns() {
        const columns = [
          {
            label: '应收月份',
            prop: 'receivableMonth',
            showOverflowTooltip: true,
          },
          {
            label: '收费项',
            prop: 'productName',
            showOverflowTooltip: true,
          },
          {
            label: '基本费',
            prop: 'productPendingAmount',
            showOverflowTooltip: true,
          },
        ];
        if (this.dialogData.showPenal) {
          columns.push({
            label: '违约金',
            prop: 'penalAmount',
            showOverflowTooltip: true,
          });
        }
        return columns;
      },
    },
    methods: {
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'cancel':
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
<style lang="scss" scoped>
  .title {
    font-weight: 600;
    font-size: 14px;
    color: #333333;
    line-height: 20px;
    display: flex;
    column-gap: 14px;
    margin-bottom: 17px;
  }

  .total {
    line-height: 48px;
    background: #f4f8fd;
    box-shadow: 0px 1px 0px 0px #eeeeee, 1px 0px 0px 0px #eeeeee, -1px 0px 0px 0px #eeeeee;
    padding: 0 10px;
    display: flex;
    justify-content: space-between;
    font-weight: 600;
    font-size: 14px;
    color: #333333;
  }
</style>
