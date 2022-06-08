<template>
  <el-dialog
    @close="handleClick('cancel')"
    title="合同缴费"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogData.show"
    width="380px"
  >
    <el-form :model="formData" ref="formData" label-width="70px">
      <el-form-item label="缴费金额" prop="">
        <el-radio-group v-model="formData.feeType">
          <el-radio label="ALL">全部</el-radio>
          <el-radio label="BASE">基本费</el-radio>
          <el-radio label="PENAL">违约金</el-radio>
        </el-radio-group>
        <el-input disabled :value="formData.amount" />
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
      <el-button type="primary" @click="handleClick('save')" :disabled="!formData.amount" v-preventReClick>确定</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapState } from 'vuex';
  import vueQr from 'vue-qr';
  import { setPay } from '@/api/common';
  import { ownerMobileUrl } from '@/configs/baseUrl';
  import Api from '../service/api';

  export default {
    name: 'ContractPay',
    props: ['dialogData'],
    components: {
      vueQr,
    },
    data() {
      return {
        formData: {},
        listTypeInfo: {
          payChannelList: [
            { label: '现金', value: 'CASH_MONEY' },
            { label: '转账', value: 'TRANSFER' },
            { label: '二维码', value: 'PAY_PING_PLUS_PLUS' },
            { label: 'POS机', value: 'CASH_CHINA_BANK_POS' },
            { label: '移动支付', value: 'TIANDING_PAY' },
            { label: '余额支付', value: 'TIANDING_BALANCE' },
            { label: '田丁代付', value: 'TIANDING_PAYEE' },
            { label: 'POS机-微信', value: 'POS_WECHAT' },
            { label: 'POS机-支付宝', value: 'POS_ALIPAY' },
            { label: 'POS机-刷卡', value: 'POS_SCAN' },
          ],
        },
        qrcode: '',
      };
    },
    computed: {
      ...mapState('user', ['userData']),
    },
    watch: {
      'dialogData.show': {
        handler(val) {
          if (val) {
            this.$set(this.formData, 'feeType', 'ALL');
            this.$set(this.formData, 'payChannel', this.listTypeInfo.payChannelList[0].value);
          }
        },
      },
      'formData.feeType': {
        handler(val) {
          switch (val) {
            case 'ALL':
              this.formData.amount = this.dialogData.data.totalData.amountTotal;
              break;
            case 'BASE':
              this.formData.amount = this.dialogData.data.totalData.baseTotal;
              break;
            case 'PENAL':
              this.formData.amount = this.dialogData.data.totalData.penalTotal;
              break;
            default:
              break;
          }
          this.createQr();
        },
      },
      'formData.payChannel': {
        handler() {
          this.createQr();
        },
      },
    },
    methods: {
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            if (this.formData.payChannel !== 'PAY_PING_PLUS_PLUS') {
              const status = await this.createBill('WEB');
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
      // 生成账单
      async createBill(chargeChannel) {
        try {
          const { chargeObjectId, chargeObjectType, contractNo, projectId, customerType, multipleTable } = this.dialogData.data;
          const { data } = await Api.baseApi(
            {
              chargeObjectId,
              chargeObjectType,
              contractNo,
              projectId,
              customerType,
              payChannel: this.formData.payChannel,
              // isPayPenal: this.formData.feeType !== 1,
              payRange: this.formData.feeType,
              contractPreviewIds: multipleTable.map((item) => item.contractPreviewId),
              payeeUser: this.userData?.userName,
              chargeEmployeeId: this.userData?.employeeId,
              chargeChannel,
            },
            'requestPayContractBill'
          );
          return this.formData.payChannel === 'PAY_PING_PLUS_PLUS' ? data : 'success';
        } catch (error) {
          console.log(error);
          return 'fail';
        }
      },
      // 生成二维码
      async createQr() {
        if (this.formData.payChannel === 'PAY_PING_PLUS_PLUS') {
          const payData = await this.createBill('WEB_2D_CODE');
          // 支付二维码
          this.qrcode = `${ownerMobileUrl()}#/paying?paySerialNo=${
            payData.accountPayRequestParam?.payRequestParam?.serialNo
          }&projectId=${this.dialogData.data.projectId}`;
          // 操作人
          payData.accountPayRequestParam.payRequestParam.payeeUser = this.userData.userName;
          payData.accountPayRequestParam.payRequestParam.chargeEmployeeId = this.userData.employeeId;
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
                // isPayPenal: this.formData.feeType !== 1, // 是否勾选总违约金
                payRange: this.formData.feeType, // 支付范围
                amount: this.formData.amount, // 支付金额
                accountPayRequestParam: payData.accountPayRequestParam, // 支付参数，由后台返回
                list: this.dialogData.data.multipleTable, // 选中的账单
              },
              chargeType: '物业缴费', // 页面title
              chargeChannel: 'WEB_2D_CODE',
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
