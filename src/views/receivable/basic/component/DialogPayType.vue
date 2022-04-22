<template>
  <el-dialog
    @close="handleClick('cancel')"
    title="收费"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogData.show"
    width="380px"
    append-to-body
  >
    <el-form :model="formData" ref="formData" label-width="70px">
      <el-form-item label="缴费金额" prop="">
        <el-input disabled :value="formData.amountTotalPending" />
      </el-form-item>
      <el-form-item label="缴费方式" prop="payChannel">
        <el-select v-model="formData.payChannel" placeholder="请选择" style="width: 100%">
          <el-option v-for="item in listTypeInfo.payChannelList" :key="item.value" :label="item.label" :value="item.value">
          </el-option>
        </el-select>
        <div class="pay-scan-img" style="margin-left: -17px" v-if="formData.payChannel === 'PAY_PING_PLUS_PLUS'"
          ><vue-qr :text="qrcode" :size="220"></vue-qr
        ></div>
      </el-form-item>
    </el-form>
    <span slot="footer" class="dialog-footer" v-if="formData.payChannel !== 'PAY_PING_PLUS_PLUS'">
      <el-button type="primary" @click="handleClick('save')" :disabled="!formData.amountTotalPending" v-preventReClick
        >确定</el-button
      >
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import vueQr from 'vue-qr';
  import { setPay, cashPay } from '@/api/common';
  import { ownerMobileUrl } from '@/configs/baseUrl';
  // import Api from '../service/api';

  export default {
    name: 'DialogPayType',
    props: ['dialogData'],
    components: {
      vueQr,
    },

    data() {
      return {
        formData: {},
        form: {},
        listTypeInfo: {
          payChannelList: [
            { label: '现金', value: 'CASH_MONEY' },
            { label: '转账', value: 'TRANSFER' },
            { label: '二维码', value: 'PAY_PING_PLUS_PLUS' },
            { label: '支票', value: 'CHECK' },
            { label: '政策性减免', value: 'DERATE_POLICY' },
            { label: '非政策性减免', value: 'DERATE_NON_POLICY' },
          ],
        },
        qrcode: '',
        // multipleTable: [],
      };
    },
    watch: {
      // 'dialogData.show': {
      //   handler(val) {
      //     if (val) {
      //       // this.$set(this.formData, 'feeType', 'ALL');
      //       this.$set(this.formData, 'payChannel', this.listTypeInfo.payChannelList[0].value);
      //       // this.formData = this.dialogData.data;
      //       const { form, multipleTable, amountTotalPending } = this.dialogData.data;
      //       this.form = form;
      //       this.multipleTable = multipleTable;
      //       this.formData.amountTotalPending = amountTotalPending;
      //     }
      //   },
      // },
      // 'formData.feeType': {
      //   handler(val) {
      //     switch (val) {
      //       case 'ALL':
      //         this.formData.amount = this.dialogData.data.totalData.amountTotalPending;
      //         break;
      //       case 'BASE':
      //         this.formData.amount = this.dialogData.data.totalData.baseTotal;
      //         break;
      //       case 'PENAL':
      //         this.formData.amount = this.dialogData.data.totalData.penalTotal;
      //         break;
      //       default:
      //         break;
      //     }
      //     this.createQr();
      //   },
      // },
      'formData.payChannel': {
        handler(val) {
          if (val === 'PAY_PING_PLUS_PLUS') this.createQr();
        },
      },
    },
    mounted() {
      this.$set(this.formData, 'payChannel', this.listTypeInfo.payChannelList[0].value);
      // this.formData = this.dialogData.data;
      const { form, amountTotalPending } = this.dialogData.data;
      this.form = form;
      // this.multipleTable = multipleTable;
      this.formData.amountTotalPending = amountTotalPending;
    },
    methods: {
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            if (this.formData.payChannel !== 'PAY_PING_PLUS_PLUS') {
              const status = await this.createBill();
              if (status === 'success') {
                this.$message.success('支付成功');
                this.$emit('after');
                this.$set(this.dialogData, 'show', false);
              }
            } else {
              this.$emit('after');
              this.$set(this.dialogData, 'show', false);
            }
            break;
          case 'cancel':
            this.$refs.formData.resetFields();
            this.formData = {};
            this.$set(this.dialogData, 'show', false);
            break;
          default:
            break;
        }
      },
      // 支付
      async createQr() {
        // 支付金额
        this.form.amount = this.formData.amountTotalPending;
        // // 操作人
        // if (this.form.accountPayRequestParam) {
        //   this.form.accountPayRequestParam.payRequestParam.payeeUser = this.userData.nickName;
        // }
        // if (evName === 'scan') {
        // 支付流水号
        this.form.serialNo = this.form.accountPayRequestParam?.payRequestParam?.serialNo;
        // 支付二维码
        this.qrcode = `${ownerMobileUrl()}#/billDetail?paySerialNo=${this.form.serialNo}&projectId=${this.form.projectId}`;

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
              list: this.form.list, // 选中的账单
            },
            chargeType: '物业缴费', // 页面title
          },
        });
      },
      // 现金支付
      async createBill() {
        await cashPay({
          chargeObjectId: this.form.chargeObjectId,
          chargeObjectType: this.form.chargeObjectType,
          customerId: this.form.customerId,
          customerType: this.form.customerType,
          // isCashPay: true,
          payChannel: this.formData.payChannel,
          // isPayPenal: true,
          payOrders: this.form.payOrders,
          payPenals: this.form.payPenals,
          payRange: this.form.payRange,
          projectId: this.form.projectId,
          receivableMonths: this.form.multipleTable.map((i) => `${i.receivableMonth}-01 08:00:00`),
        });
        this.$message.success('支付成功');
        this.dialogPayShow = false;
        // this.getTableList();
      },
    },
  };
</script>

<style lang="scss" scoped></style>
