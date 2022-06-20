<template>
  <el-dialog
    @close="handleClick('cancel')"
    title="收预收款"
    lock-scroll
    class="normal-dialog advancePay"
    :visible.sync="dialogData.show"
    width="450px"
  >
    <div>
      <div class="mb-20 advancePay-tip">
        客户名称：<span style="font-weight: bold">{{ dialogData.data.renterName }}</span>
      </div>
      <el-form :model="formData" :rules="rules" ref="formData" label-width="80px" class="pay-detail">
        <el-form-item label="当前欠款">
          <span style="color: #f55023">{{ dialogData.data.totalPendingAmount }} </span>元
        </el-form-item>
        <el-form-item label="账户余额"> {{ accountBalance }} 元 </el-form-item>
        <el-form-item label="缴费金额" prop="amount">
          <el-input
            :value="formData.amount"
            v-inputLimit="{ limit: 2, type: '+' }"
            @input="
              (val) => {
                if (!(val > 100000000)) $set(formData, 'amount', val);
              }
            "
          />
        </el-form-item>
        <el-form-item
          label="缴费方式"
          prop="payChannel"
          :rules="[{ required: true, message: '请选择缴费方式', trigger: ['blur', 'change'] }]"
        >
          <el-select v-model="formData.payChannel" placeholder="请选择" style="width: 100%">
            <el-option v-for="item in listTypeInfo.payChannelList" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
          <div
            v-loading="qrLoading"
            class="advancePay-scan-img"
            style="margin-top: 10px; width: 180px"
            v-if="
              formData.payChannel === 'PAY_PING_PLUS_PLUS' &&
              !Number.isNaN(Number(this.formData.amount)) &&
              this.formData.amount !== '' &&
              this.formData.amount > 0
            "
          >
            <vue-qr :text="qrcode" :size="180" />
          </div>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input type="textarea" rows="4" v-model="formData.remark" placeholder="请输入备注" maxlength="100" show-word-limit />
        </el-form-item>
      </el-form>
    </div>
    <span slot="footer" class="dialog-footer" v-if="formData.payChannel !== 'PAY_PING_PLUS_PLUS'">
      <el-button
        type="primary"
        @click="formData.amount && handleClick('save')"
        :disabled="!formData.amount || Number(formData.amount) === 0"
        v-preventReClick
      >
        确定
      </el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import vueQr from 'vue-qr';
  import { Loading } from 'element-ui';
  import { mapActions, mapState } from 'vuex';
  import { setPay } from '@/api/common';
  import { ownerMobileUrl } from '@/configs/baseUrl';
  import { debounce, numberToFixed } from '@/utils/util';
  import { moreLessThanNum } from '@/utils/validate';
  import Api from '../service/api';
  import { PAY_CHANNEL } from '@/enums/commonEnum';

  export default {
    name: 'DialogForm',
    props: ['dialogData'],
    components: {
      vueQr,
    },
    data() {
      return {
        qrLoading: false,
        formData: {
          amount: '',
          remark: '',
        },
        balance: 0,
        rules: {
          amount: [
            { required: true, message: '请输入缴费金额', trigger: ['blur', 'change'] },
            {
              validator: (rule, value, callback) => moreLessThanNum(rule, value, callback, { moreThanNum: 0, label: '缴费金额' }),
              trigger: ['blur', 'change'],
            },
          ],
        },
        listTypeInfo: {
          payChannelList: PAY_CHANNEL,
        },
        qrcode: '',
      };
    },
    computed: {
      ...mapState('user', ['userData']),
      accountBalance() {
        return this.balance + Number(this.formData.amount) - Number(this.dialogData.data.totalPendingAmount) >= 0
          ? numberToFixed(this.balance + Number(this.formData.amount) - Number(this.dialogData.data.totalPendingAmount), 2)
          : 0;
      },
    },
    watch: {
      'dialogData.show': {
        async handler(val) {
          if (val) {
            const { data } = await Api.baseApi(this.dialogData.data, 'advanceContractDetails');
            this.balance = Number(data.advanceAccounts[0].balance);
            this.$set(this.formData, 'payChannel', Object.values(this.listTypeInfo.payChannelList)[0].value);
          }
        },
      },
      'formData.payChannel': {
        handler() {
          this.createQr();
        },
      },
      'formData.amount': {
        // el-input的input事件无法加防抖，只能进行监控
        handler: debounce(async function (val) {
          if (val && !Number.isNaN(Number(val)) && val !== '' && Number(val) > 0) this.createQr();
        }, 300),
      },
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      moreLessThanNum,
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            if (this.formData.payChannel !== 'PAY_PING_PLUS_PLUS') {
              this.$refs.formData.validate(async (valid) => {
                if (valid) {
                  const loading = Loading.service({
                    lock: true,
                    text: '支付中，请稍等',
                    background: 'rgba(0, 0, 0, 0)',
                    fullscreen: true,
                  });
                  try {
                    const status = await this.createBill('WEB');
                    if (status === 'success') {
                      setTimeout(async () => {
                        await this.getTableData();
                        loading.close();
                        this.$message.success('支付成功');
                        this.$set(this.dialogData, 'show', false);
                      }, 1000);
                    }
                  } catch (error) {
                    loading.close();
                  }
                }
              });
            } else {
              this.$set(this.dialogData, 'show', false);
            }
            break;
          case 'cancel':
            this.$refs.formData.resetFields();
            this.balance = 0;
            this.$set(this.dialogData, 'show', false);
            break;
          default:
            break;
        }
      },
      // 生成账单
      async createBill(chargeChannel) {
        try {
          const { contractNo, projectId } = this.dialogData.data;
          const { data } = await Api.baseApi(
            {
              amount: this.formData.amount,
              contractNo,
              projectId,
              remark: this.formData.remark,
              payChannel: this.formData.payChannel,
              payeeUser: this.userData?.userName,
              chargeEmployeeId: this.userData?.employeeId,
              chargeChannel,
            },
            'advanceCharge'
          );
          return this.formData.payChannel === 'PAY_PING_PLUS_PLUS' ? data : 'success';
        } catch (error) {
          console.log(error);
          return 'fail';
        }
      },
      // 生成二维码
      async createQr() {
        if (this.formData.payChannel === 'PAY_PING_PLUS_PLUS' && this.formData.amount) {
          this.qrLoading = true;
          const payData = await this.createBill('WEB_2D_CODE');
          if (payData !== 'fail') {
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
                  amount: this.formData.amount, // 支付金额
                  accountPayRequestParam: payData.accountPayRequestParam, // 支付参数，由后台返回
                },
                chargeType: '预缴费', // 页面title
                chargeChannel: 'WEB_2D_CODE',
              },
            });
            this.qrLoading = false;
          }
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  .advancePay {
    &-detail {
      padding: 30px;
      background: #f3f6fb;
      border-radius: 2px;
      font-size: 14px;
      color: #1b355a;
    }
    &-tip {
      color: #1b355a;
      font-size: 15px;
    }
  }
</style>
