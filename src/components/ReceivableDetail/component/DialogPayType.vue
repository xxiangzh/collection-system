<template>
  <el-dialog
    @close="handleClick('cancel')"
    title="收费"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="440px"
    append-to-body
  >
    <el-form :model="form" ref="form" label-width="100px">
      <el-form-item label="缴费方式" prop="payChannel">
        <payType
          :form.sync="form"
          v-if="dialogData.show"
          :show="dialogVisible"
          v-on="$listeners"
          @createQr="createQr"
          :showCode="false"
          :noCodeButRequest="true"
        />
      </el-form-item>
      <el-form-item label="零星收款单号" prop="oddSerialNo" v-if="deductShow">
        <el-select v-model="form.oddSerialNo" style="width: 100%" @change="oddSerialNoChange">
          <el-option v-for="item in oddSerialNoList" :key="item.id" :label="item.no" :value="item.no" />
        </el-select>
      </el-form-item>
      <el-form-item v-if="deductShow" label="未退金额">
        <el-input disabled :value="form.refundAvailableAmount" />
        <div class="dialog" v-if="overAmount">
          <div>
            提示: 转入未退金额
            <span class="colorPrimary">{{ form.refundAvailableAmount }}</span>
            元中核销欠款金额为
            <span class="colorPrimary">{{ form.inputTotal }}</span>
            元, 剩余
            <span class="colorPrimary">
              {{
                Big(Number(form.refundAvailableAmount || 0))
                  .minus(Number(form.inputTotal || 0))
                  .toNumber()
              }}
            </span>
            元。
          </div>
          <div>请选择转入收费项，转入预收账户！</div>
        </div>
      </el-form-item>
      <el-form-item v-else label="缴费金额" prop="">
        <el-input disabled :value="form.inputTotal" />
        <div class="dialog" v-if="overAmount">
          <div>
            提示: 缴费金额
            <span class="colorPrimary">{{ form.amountTotalPending }}</span>
            元, 剩余
            <span class="colorPrimary">
              {{
                Big(Number(form.inputTotal || 0))
                  .minus(Number(form.amountTotalPending || 0))
                  .toNumber()
              }}
            </span>
            元。
          </div>
          <div>请选择转入收费项，转入预收账户！</div>
        </div>
      </el-form-item>
      <el-form-item label="转入收费项" prop="toAdvanceProductId" v-if="overAmount">
        <el-select v-model="form.toAdvanceProductId" style="width: 100%" @change="toAdvanceProductIdChange">
          <el-option v-for="item in toAdvanceProductList" :key="item.value" :label="item.label" :value="item.value" />
        </el-select>
      </el-form-item>
      <el-form-item v-if="form.payChannel !== 'ONLINE_PAY'" label="备注" prop="remark">
        <el-input v-model="form.remark" type="textarea" />
      </el-form-item>
      <el-form-item>
        <div
          class="pay-scan-img"
          :style="'margin: -18px 0 -18px -17px'"
          v-loading="qrLoading"
          v-if="dialogData.show && form.payChannel === 'ONLINE_PAY' && form.qrcode"
        >
          <vue-qr :text="form.qrcode" :size="180" />
        </div>
      </el-form-item>
    </el-form>
    <span slot="footer" v-if="form.payChannel !== 'ONLINE_PAY'">
      <el-button type="primary" @click="handleClick('save')" :disabled="!saveDisabled" v-preventReClick>确定</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import vueQr from 'vue-qr';
  import { setPay } from '@/api/common';
  import { ownerMobileUrl } from '@/configs/baseUrl';
  import payType from '@/components/PayType/index.vue';
  import pApi from '@/api/pay';
  import Api from '../service/api';
  import { loadingFun } from '@/utils/util';

  export default {
    name: 'DialogPayType',
    props: ['dialogData'],
    components: {
      payType,
      vueQr,
    },

    data() {
      return {
        form: {
          qrcode: '',
          serialNo: '',
          toAdvanceProductId: '',
          oddSerialNo: '',
          refundAvailableAmount: '',
        },
        qrLoading: false,
        dialogVisible: false, // 用于在支付方式组件监听show字段
        toAdvanceProductList: [],
        oddSerialNoList: [],
      };
    },
    computed: {
      overAmount() {
        // 是否超出；支付方式不同时，判断依据也不同
        return this.deductShow
          ? Number(this.form.refundAvailableAmount) > Number(this.form.inputTotal)
          : Number(this.form.inputTotal) > Number(this.form.amountTotalPending);
      },
      saveDisabled() {
        let result = true;
        if (this.deductShow) {
          result = Boolean(`${this.form.oddSerialNo}`);
          if (!result) return result;
        }
        if (this.overAmount) {
          result = Boolean(`${this.form.toAdvanceProductId}`);
          if (!result) return result;
        }
        return result;
      },
      deductShow() {
        return this.dialogData.type !== 'MULTI' && this.form.payChannel === 'DEDUCT';
      },
    },
    watch: {
      'form.payChannel': {
        async handler() {
          if (this.deductShow) {
            const { projectId, chargeObjectId, chargeObjectType } = this.form;
            const { data: oddSerialNoList } = await Api.baseApi(
              { projectId, chargeObjectId, chargeObjectType },
              'listRefundingOdd'
            );
            this.oddSerialNoList = oddSerialNoList;
            this.form.oddSerialNo = oddSerialNoList?.[0]?.no || '';
            this.form.refundAvailableAmount = oddSerialNoList?.[0]?.restAmount;
          } else {
            // 支付方式不是抵扣的话，不需要零星单号与未退金额
            this.form.oddSerialNo = '';
            this.form.refundAvailableAmount = '';
          }

          if (this.overAmount) {
            this.toAdvanceProductList = [];
            this.form.multipleTable.forEach((item) => {
              item.detailList.forEach(({ isCheckBasic, isCheckPenalty, productId, productName }) => {
                if (!this.toAdvanceProductList.find((i) => i.value === productId) && (isCheckBasic || isCheckPenalty)) {
                  this.toAdvanceProductList.push({ value: productId, label: productName });
                }
              });
            });
          }
        },
      },
      overAmount(val) {
        // 不超出的话，不需要转入收费项id
        if (!val) {
          this.form.toAdvanceProductId = '';
        }
      },
    },
    created() {
      this.$nextTick(async () => {
        this.dialogVisible = true;
        this.form = { ...this.form, ...this.dialogData.data };
      });
    },
    methods: {
      toAdvanceProductIdChange(val) {
        this.form.payChannel === 'ONLINE_PAY' && val && this.createQr();
      },
      oddSerialNoChange(v) {
        const { restAmount: refundAvailableAmount } = this.oddSerialNoList.find((i) => i.no === v);
        this.form.refundAvailableAmount = refundAvailableAmount;
      },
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
      // 支付
      async createQr() {
        if (this.overAmount && !this.form.toAdvanceProductId) return;
        this.qrLoading = true;
        // 预缴费请求参数
        const requestParam = await this.createBill();
        // 支付流水号
        this.form.serialNo = requestParam.accountPayRequestParam?.payRequestParam?.serialNo;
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
              customerId: this.form.customerId,
              customerType: this.form.customerType,
            },
            requestParam,
            chargeType: '物业缴费', // 页面title
          },
        });
        this.qrLoading = false;
      },
      // 现金支付
      async createBill() {
        // 支付金额
        this.form.amount = this.deductShow ? this.form.refundAvailableAmount : this.form.inputTotal;
        const requestParam = await pApi.pay(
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
            toAdvanceProductId: this.form.toAdvanceProductId, // 金额多收转预收的收费项id
            oddSerialNo: this.form.oddSerialNo, // 零星收款单号
            contractNo: this.form.contractNo,
          },
          'basicCharge'
        );
        return requestParam;
      },
    },
  };
</script>
<style scoped>
  .dialog {
    position: relative;
    margin-top: 15px;
    padding: 5px 10px;
    line-height: 1.5;
    background: rgba(234, 241, 249);
    color: #666;
    border-radius: 4px;
    font-size: 12px;
  }

  .dialog::before {
    content: '';
    position: absolute;
    border: 8px solid;
    border-color: transparent transparent rgba(234, 241, 249) transparent;
    left: 12px;
    top: -14px;
  }
  .colorPrimary {
    color: #2d73da;
  }
</style>
