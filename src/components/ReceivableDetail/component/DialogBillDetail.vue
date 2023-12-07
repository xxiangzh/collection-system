<template>
  <el-dialog @close="handleClick('cancel')" title="明细" lock-scroll class="normal-dialog" :visible.sync="dialogVisible">
    <elm-table
      v-loading="isLoading"
      border
      :columns="columns"
      :data="tableData"
      :showPagination="false"
      :highlight-current-row="false"
      maxHeight="400px"
    />
  </el-dialog>
</template>

<script>
  import Api from '../service/api';

  export default {
    name: 'DialogPayType',
    props: ['dialogData'],
    data() {
      return {
        dialogVisible: false, // 用于在支付方式组件监听show字段
        isLoading: false,
        tableData: [],
        columns: [
          {
            label: '费用类型',
            prop: 'feeTypeText',
            minWidth: 150,
            showOverflowTooltip: true,
          },
          {
            label: '生成时间',
            prop: 'createTime',
            minWidth: 150,
            showOverflowTooltip: true,
          },
          {
            label: '金额',
            prop: 'amount',
            minWidth: 150,
            showOverflowTooltip: true,
          },
          {
            label: '备注',
            prop: 'description',
            minWidth: 150,
            showOverflowTooltip: true,
          },
        ],
      };
    },
    created() {
      this.$nextTick(async () => {
        this.dialogVisible = true;
        try {
          this.isLoading = true;
          const _DATA = this.dialogData.data;
          const { data: tableData } = await Api.baseApi(
            {
              // businessCode: _DATA.businessCode,
              chargeObjectId: _DATA.chargeObjectId,
              chargeObjectType: _DATA.chargeObjectType,
              contractNo: _DATA.contractNo,
              customerId: _DATA.customerId,
              customerType: _DATA.customerType,
              feeType: _DATA.feeType,
              masterOwnerId: _DATA.masterOwnerId,
              productId: _DATA.productId,
              projectId: _DATA.projectId,
              receivableMonth: _DATA.receivableMonth,
              nonCodeFlag: _DATA.nonCodeFlag,
            },
            'billDetail'
          );
          this.tableData = tableData;
        } finally {
          this.isLoading = false;
        }
      });
    },
    methods: {
      handleClick(evName) {
        switch (evName) {
          case 'cancel':
            this.dialogVisible = false;
            setTimeout(() => {
              this.$emit('input', false);
            }, 500);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
<style scoped></style>
