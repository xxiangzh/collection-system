<template>
  <el-dialog
    @close="handleClick('cancel')"
    title="收费"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="380px"
    append-to-body
  >
    <el-form :model="form" ref="form" label-width="70px">
      <el-form-item label="缴费金额" prop="">
        <el-input disabled :value="form.amountTotalPending" />
      </el-form-item>
      <el-form-item label="缴费方式" prop="payChannel">
        <payType :form.sync="form" @createQr="createQr" v-if="dialogData.show" :show="dialogVisible" v-on="$listeners" />
      </el-form-item>
      <el-form-item v-if="form.payChannel !== 'ONLINE_PAY'" label="备注" prop="remark">
        <el-input v-model="form.remark" type="textarea" />
      </el-form-item>
    </el-form>
    <span slot="footer" v-if="form.payChannel !== 'ONLINE_PAY'">
      <el-button type="primary" @click="handleClick('save')" :disabled="!form.amountTotalPending" v-preventReClick
        >确定</el-button
      >
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { setPay } from '@/api/common';
  import { ownerMobileUrl } from '@/configs/baseUrl';
  import payType from '@/components/PayType/index.vue';
  import pApi from '@/api/pay';

  export default {
    name: 'DialogPayType',
    props: ['dialogData'],
    components: {
      payType,
    },

    data() {
      return {
        form: {
          qrcode: '',
          serialNo: '',
        },
        dialogVisible: false, // 用于在支付方式组件监听show字段
      };
    },
    created() {
      this.$nextTick(async () => {
        this.dialogVisible = true;
        this.form = { ...this.form, ...this.dialogData.data };
      });
    },
    methods: {
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            await this.createBill();
            this.$message.success('支付成功');
            this.$emit('payAfter');
            this.handleClick('cancel');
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
      // 支付
      async createQr() {
        // 支付金额
        this.form.amount = this.form.amountTotalPending;
        // 支付流水号
        this.form.serialNo = this.form.accountPayRequestParam?.payRequestParam?.serialNo;
        // 支付二维码
        this.form.qrcode = `${ownerMobileUrl()}#/paying?paySerialNo=${this.form.serialNo}&projectId=${this.form.projectId}`;
        // 存储支付参数-移动端使用
        await setPay({
          paySerialNo: this.form.serialNo, // 支付流水号
          payingContext: {
            // 用于显示在支付页
            curProjectInfo: {
              projectName: this.form.projectName, // 项目名称
              projectId: this.form.projectId, // 项目ID
              chargeObjectName: this.form.chargeObjectName, // 楼栋房屋
              customerName: this.form.customerName, // 客户名称
            },
            requestParam: {
              isPayPenal: true, // 是否勾选总违约金
              amount: this.form.amount, // 支付金额
              accountPayRequestParam: this.form.accountPayRequestParam, // 支付参数，由后台返回
              // list: this.form.list, // 选中的账单
            },
            chargeType: '物业缴费', // 页面title
          },
        });
      },
      // 现金支付
      async createBill() {
        await pApi.pay(
          {
            chargeObjectId: this.form.chargeObjectId,
            chargeObjectType: this.form.chargeObjectType,
            customerId: this.form.customerId,
            customerType: this.form.customerType,
            payChannel: this.form.payChannel,
            payOrders: this.form.payOrders,
            payPenals: this.form.payPenals,
            payRange: this.form.payRange,
            projectId: this.form.projectId,
            receivableMonths: this.form.multipleTable.map((i) => `${i.receivableMonth}-01 08:00:00`),
            chargeChannel: 'WEB',
            remark: this.form.remark,
            payAmount: this.form.amount, // 支付金额
          },
          'basicCharge'
        );
      },
    },
  };
</script>
