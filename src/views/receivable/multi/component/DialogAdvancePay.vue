<template>
  <div>
    <AdvancePay
      @input="(val) => $emit('input', val)"
      :form.sync="form"
      :isLoading="isLoading"
      :listData="listData"
      @pay="handleClick"
    />
    <dialog-pay-confirm
      :qrLoading="qrLoading"
      v-model="dialogPayShow"
      v-if="dialogPayShow"
      :form.sync="form"
      @pay="handleCashPay"
      @createQr="createQr"
      @codePayAfter="
        () => {
          init();
          getTableData();
        }
      "
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { Loading } from 'element-ui';
  import { useProject } from '@/hooks/event/useProject';
  import { ownerMobileUrl } from '@/configs/baseUrl';
  import pApi from '@/api/pay';
  import Api from '../service/api';
  import { setPay } from '@/api/common';
  import AdvancePay from '@/components/AdvancePay/index.vue';
  import DialogPayConfirm from '@/components/DialogPayConfirm/index.vue';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    components: {
      AdvancePay,
      DialogPayConfirm,
    },
    data() {
      return {
        dialogPayShow: false,
        isLoading: false,
        qrLoading: false,
        chargeDetails: [],
        listData: [],
        form: {
          amount: 0,
          payChannel: '',
          qrcode: '',
          serialNo: '',
          remark: '',
        },
      };
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
        projectName: useProject().projectName,
        projectId: useProject().projectId,
      };
      await this.init();
    },
    methods: {
      ...mapActions('table', ['getTableData']),

      // 处理表单点击事件
      async handleClick(checkboxActive) {
        this.chargeDetails = this.listData.filter((i) => checkboxActive.includes(i.accountId));
        this.chargeDetails.forEach((i) => {
          i.monthNum ? (i.month = i.monthNum) : null;
        });
        this.dialogPayShow = true;
      },
      // 生成订单
      async createBill() {
        const requestParam = await pApi.pay(
          {
            chargeDetails: this.chargeDetails,
            amount: this.form.amount,
            contractNo: this.form.contractNo,
            projectId: this.form.projectId,
            remark: this.form.remark,
            payChannel: this.form.payChannel,
            chargeChannel: this.form.chargeChannel,
          },
          'multiAdvancePay'
        );
        return requestParam;
      },
      // 现金支付确认
      async handleCashPay() {
        const loading = Loading.service({
          lock: true,
          text: '支付中，请稍等',
          background: 'rgba(0, 0, 0, 0)',
          fullscreen: true,
        });
        try {
          await this.createBill();
          setTimeout(async () => {
            await this.getTableData();
            loading.close();
            this.$message.success('支付成功');
            this.dialogPayShow = false;
            this.$emit('input', false);
          }, 3000);
        } catch (error) {
          loading.close();
        }
      },
      // 扫码支付
      async createQr() {
        this.qrLoading = true;
        const payData = await this.createBill();
        if (payData !== 'fail') {
          this.form.serialNo = payData.accountPayRequestParam?.payRequestParam?.serialNo;
          // 支付二维码
          this.form.qrcode = `${ownerMobileUrl()}#/paying?paySerialNo=${
            payData.accountPayRequestParam?.payRequestParam?.serialNo
          }&projectId=${this.form.projectId}`;
          // 存储支付参数-移动端使用
          await setPay({
            paySerialNo: payData.accountPayRequestParam?.payRequestParam?.serialNo, // 支付流水号
            payingContext: {
              curProjectInfo: {
                projectName: this.form.projectName, // 项目名称
                projectId: this.form.projectId, // 项目ID
                contractNo: this.form.contractNo, // 合同编号
                customerName: this.form.renterName, // 客户名称
                customerId: this.form.customerId,
                customerType: this.form.customerType,
              },
              requestParam: {
                amount: this.form.amount, // 支付金额
                accountPayRequestParam: payData.accountPayRequestParam, // 支付参数，由后台返回
              },
              chargeType: '预缴费', // 页面title
            },
          });
          this.qrLoading = false;
        }
      },
      async init() {
        this.isLoading = true;
        const { data: configRules } = await Api.baseApi({ id: this.form.projectId }, 'getConfigByProjectId');
        const { data } = await Api.baseApi(
          {
            contractNo: this.form.contractNo,
            projectId: this.form.projectId,
            customerName: this.form.renterName, // 客户名称
            customerId: this.form.customerId,
            customerType: this.form.customerType,
          },
          'advanceContractDetails'
        );
        const _list = data?.advanceAccounts || [];
        this.listData = _list.map((i) => {
          i.amount = 0;
          i.receivableAmount = undefined;
          i.isPenalDisabled = configRules?.penalRule === 'MUST';
          i.isPayPenal = configRules?.penalRule === 'MUST';
          return i;
        });
        this.$nextTick(() => {
          this.isLoading = false;
        });
      },
    },
  };
</script>
