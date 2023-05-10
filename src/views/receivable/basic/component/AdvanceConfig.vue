<template>
  <div>
    <AdvancePay
      @input="(val) => $emit('input', val)"
      :form.sync="form"
      :isLoading="isLoading"
      :listData="listData"
      @pay="handleClick"
    />
    <dialog-pay-confirm v-model="dialogPayShow" v-if="dialogPayShow" :form.sync="form" :fields="fields" @pay="handleCashPay" />
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { Loading } from 'element-ui';
  import { useProject } from '@/hooks/event/useProject';
  import { fetch } from '../service/interactors.js';
  import pApi from '@/api/pay';
  import AdvancePay from '@/components/AdvancePay/index.vue';
  import DialogPayConfirm from '@/components/DialogPayConfirm/index.vue';
  import Api from '../service/api';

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
        chargeDetails: [],
        listData: [],
        form: {
          amount: 0,
          payChannel: '',
          serialNo: '',
          remark: '',
        },
        configRules: null,
        fields: undefined,
      };
    },
    computed: {
      // 是否减免本月违约金，配置了减免本月违约金并且缴费总额大于等于未收合计则可以减免
      deductionFlag() {
        const deductionFlag = this.configRules?.deductionFlag;
        return deductionFlag && this.Big(this.form.amount).gte(this.form.totalPendingAmount);
      },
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
        await this.getDeductAmount();
        this.fields = this.form.deductAmount
          ? [
              {
                label: '物业项目',
                value: this.form.projectName,
              },
              {
                label: '客户名称',
                value: this.form.customerName || this.form.renterName,
              },
              {
                label: '计费对象',
                value: this.form.chargeObjectName || this.form.plateNo,
              },
              {
                label: '本月违约金减免',
                value: this.form.deductAmount,
                render: `<span class="pay-detail-num">${this.form.deductAmount}</span><span> 元</span>`,
              },
              {
                label: '收款金额',
                value: this.form.chargeAmount || this.form.amount,
                render: `<span class="pay-detail-num">${this.form.chargeAmount || this.form.amount}</span><span> 元</span>`,
              },
            ]
          : undefined;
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
            deductionFlag: this.deductionFlag,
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
      async init() {
        this.isLoading = true;
        const configRules = await fetch({ id: this.form.projectId }, 'getConfigByProjectId');
        this.configRules = configRules;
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
      // 减免时查询总的减免违约金
      async getDeductAmount() {
        if (this.deductionFlag) {
          const { projectId, customerId, customerType, chargeObjectId, chargeObjectType } = this.form;
          const {
            data: { totalAmount: deductAmount },
          } = await Api.baseApi({ projectId, customerId, customerType, chargeObjectId, chargeObjectType }, 'getDeductAmount');
          this.$set(this.form, 'deductAmount', deductAmount);
        }
      },
    },
  };
</script>
