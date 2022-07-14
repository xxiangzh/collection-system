<template>
  <el-dialog
    @close="handleClick('cancel')"
    title="合同缴费"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogData.show"
    width="380px"
  >
    <el-form :model="form" ref="form" label-width="70px">
      <el-form-item label="缴费金额" prop="">
        <el-radio-group v-model="form.feeType">
          <el-radio label="ALL">全部</el-radio>
          <el-radio label="BASE">基本费</el-radio>
          <el-radio label="PENAL">违约金</el-radio>
        </el-radio-group>
        <el-input disabled :value="form.amount" />
      </el-form-item>
      <el-form-item label="缴费方式" prop="payChannel">
        <payType :form.sync="form" @createQr="createQr" />
      </el-form-item>
    </el-form>
    <span slot="footer" class="dialog-footer" v-if="form.payChannel !== 'PAY_PING_PLUS_PLUS'">
      <el-button type="primary" @click="handleClick('save')" :disabled="!form.amount" v-preventReClick>确定</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { setPay } from '@/api/common';
  import { ownerMobileUrl } from '@/configs/baseUrl';
  import pApi from '@/api/pay';
  import payType from '@/components/PayType/index.vue';

  export default {
    name: 'ContractPay',
    props: ['dialogData'],
    components: {
      payType,
    },
    data() {
      return {
        form: {
          qrcode: '',
        },
      };
    },
    watch: {
      'dialogData.show': {
        handler(val) {
          if (val) {
            this.$set(this.form, 'feeType', 'ALL');
          }
        },
      },
      'form.feeType': {
        handler(val) {
          switch (val) {
            case 'ALL':
              this.form.amount = this.dialogData.data.totalData.amountTotal;
              break;
            case 'BASE':
              this.form.amount = this.dialogData.data.totalData.baseTotal;
              break;
            case 'PENAL':
              this.form.amount = this.dialogData.data.totalData.penalTotal;
              break;
            default:
              break;
          }
          this.createQr();
        },
      },
    },
    methods: {
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            await this.createBill();
            this.$message.success('支付成功');
            this.$emit('after');
            this.$set(this.dialogData, 'show', false);
            break;
          case 'cancel':
            this.$refs.form.resetFields();
            this.$set(this.dialogData, 'show', false);
            break;
          default:
            break;
        }
      },
      // 生成账单
      async createBill() {
        try {
          const { chargeObjectId, chargeObjectType, contractNo, projectId, customerType, multipleTable } = this.dialogData.data;
          const requestParam = await pApi.pay(
            {
              chargeObjectId,
              chargeObjectType,
              contractNo,
              projectId,
              customerType,
              payChannel: this.form.payChannel,
              payRange: this.form.feeType,
              contractPreviewIds: multipleTable.map((item) => item.contractPreviewId),
              chargeChannel: this.form.chargeChannel,
            },
            'multiCharge'
          );
          return requestParam;
        } catch (error) {
          console.log(error);
        }
      },
      // 生成二维码
      async createQr() {
        if (this.form.payChannel === 'PAY_PING_PLUS_PLUS') {
          if (Number(this.form.amount) === 0) {
            this.form.qrcode = '';
            return;
          }
          const payData = await this.createBill();
          // 支付二维码
          this.form.qrcode = `${ownerMobileUrl()}#/paying?paySerialNo=${
            payData.accountPayRequestParam?.payRequestParam?.serialNo
          }&projectId=${this.dialogData.data.projectId}`;
          // 存储支付参数-移动端使用
          await setPay({
            paySerialNo: payData.accountPayRequestParam?.payRequestParam?.serialNo, // 支付流水号
            payingContext: {
              curProjectInfo: {
                projectName: this.dialogData.data.projectName, // 项目名称
                projectId: this.dialogData.data.projectId, // 项目ID
                contractNo: this.dialogData.data.contractNo, // 合同编号
                customerName: this.dialogData.data.renterName, // 客户名称
              },
              requestParam: {
                payRange: this.form.feeType, // 支付范围
                amount: this.form.amount, // 支付金额
                accountPayRequestParam: payData.accountPayRequestParam, // 支付参数，由后台返回
                list: this.dialogData.data.multipleTable, // 选中的账单
              },
              chargeType: '物业缴费', // 页面title
            },
          });
        }
      },
    },
  };
</script>
<style lang="scss" scoped>
  ::v-deep .el-radio {
    margin-right: 15px;
  }
</style>
