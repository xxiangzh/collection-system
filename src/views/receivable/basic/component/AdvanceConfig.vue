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
  import { fetch } from '../service/interactors.js';
  import pApi from '@/api/pay';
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
            chargeObjectId: this.form.chargeObjectId,
            chargeObjectName: this.form.buildFloorRoom,
            chargeObjectType: this.form.chargeObjectType,
            customerId: this.form.customerId,
            customerType: this.form.customerType,
            projectId: this.form.projectId,
            remark: this.form.remark,
            payChannel: this.form.payChannel,
            chargeChannel: this.form.chargeChannel,
          },
          'basicAdvancePay'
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
        // 预缴费请求参数
        const requestParam = await this.createBill();
        // 支付流水号
        this.form.serialNo = requestParam.accountPayRequestParam.payRequestParam.serialNo;
        // 支付二维码
        this.form.qrcode = `${ownerMobileUrl()}#/paying?paySerialNo=${this.form.serialNo}&projectId=${this.form.projectId}`;
        // 存储支付参数-移动端使用
        await setPay({
          paySerialNo: this.form.serialNo, // 支付流水号
          // 用于显示在支付页
          payingContext: {
            curProjectInfo: {
              projectName: this.form.projectName, // 项目名称
              chargeObjectName: this.form.chargeObjectName, // 楼栋房屋
              customerName: this.form.customerName, // 客户名称
              customerId: this.form.customerId,
              customerType: this.form.customerType,
            },
            requestParam,
            chargeType: '预缴费',
          },
        });
        this.qrLoading = false;
      },
      async init() {
        this.isLoading = true;
        const configRules = await fetch({ id: this.form.projectId }, 'getConfigByProjectId');
        const res = await fetch(
          {
            chargeObjectId: this.form.chargeObjectId,
            chargeObjectName: this.form.chargeObjectName,
            chargeObjectType: this.form.chargeObjectType,
            projectId: this.form.projectId,
            customerName: this.form.customerName, // 客户名称
            customerId: this.form.customerId,
            customerType: this.form.customerType,
          },
          'advanceDetails'
        );
        const _list = res?.advanceAccounts || [];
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
