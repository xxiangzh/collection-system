<template>
  <el-dialog
    @close="handleClick('cancel')"
    title="收款"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="440px"
    append-to-body
  >
    <el-form :model="form" ref="form" label-width="100px">
      <el-form-item label="付款方式" prop="payChannel">
        <payType :form.sync="form" v-if="dialogData.show" v-on="$listeners" />
      </el-form-item>
      <el-form-item label="付款金额" prop="">
        <el-input disabled :value="form.payAmount" />
      </el-form-item>
    </el-form>
    <span slot="footer">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick>确定</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import payType from '@/components/PayType/index.vue';
  import Api from '../service/api';
  import { loadingFun } from '@/utils/util';

  export default {
    name: 'DialogPayNew',
    props: ['dialogData'],
    components: {
      payType,
    },

    data() {
      return {
        form: {},
        dialogVisible: false, // 用于在支付方式组件监听show字段
      };
    },
    computed: {},
    watch: {},
    created() {
      this.$nextTick(async () => {
        this.dialogVisible = true;
        this.form = { ...this.form, ...this.dialogData.data };
        this.type = this.dialogData.type || 'detail';
      });
    },
    methods: {
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            loadingFun(
              this.createBill,
              () => {
                this.$message.success('支付成功');
                this.$emit('payAfter');
                this.handleClick('cancel');
              },
              3000,
              false
            );
            break;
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
      async createBill() {
        await Api.baseApi(
          {
            chargeChannel: 'WEB',
            chargeObjectId: this.form.chargeObjectId,
            chargeObjectType: this.form.chargeObjectType,
            contractNo: this.form.contractNo,
            customerId: this.form.customerId,
            customerType: this.form.customerType,
            payAmount: this.form.payAmount,
            payWay: this.form.payChannel,
            products: this.form[this.type === 'detail' ? 'billDetails' : 'billDetailsByMonth']
              .filter((item) => {
                return this.Big(item.balanceAmount || 0)
                  .plus(item.penalAmount || 0)
                  .gt(0);
              })
              .map((item) => {
                return this.type === 'detail'
                  ? {
                      payOrderAmount: item.balanceAmount || 0,
                      payOrders: item.unPayOrderList,
                      payPenalAmount: item.penalAmount || 0,
                      payPenals: item.unPayPenalList,
                      productId: item.productId,
                      productName: item.productName,
                    }
                  : {
                      payOrderAmount: item.balanceAmount || 0,
                      payOrders: item.unPayOrderListByMonth,
                      payPenalAmount: item.penalAmount || 0,
                      payPenals: item.unPayPenalListByMonth,
                      productId: item.productId,
                      productName: item.productName,
                      receivableMonth: item.receivableMonth,
                    };
              }),
            projectId: this.form.projectId,
            receiptRemark: this.form.receiptRemark,
            remark: this.form.remark,
            surplusPayPenal: false,
          },
          'requestPayBillNew'
        );
      },
    },
  };
</script>
<style scoped></style>
