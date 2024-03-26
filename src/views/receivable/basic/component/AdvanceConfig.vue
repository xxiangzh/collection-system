<template>
  <div>
    <AdvancePay
      @input="(val) => $emit('input', val)"
      :form.sync="form"
      :isLoading="isLoading"
      :listData="listData"
      :panelConfig="panelConfig"
      @pay="handleClick"
    />
    <dialog-pay-confirm v-model="dialogPayShow" v-if="dialogPayShow" :form.sync="form" @pay="handleCashPay">
      <template slot="payBottomContent">
        <div v-if="deductTip" class="mt-10 deduct-tip">{{ deductTip }}</div>
      </template>
    </dialog-pay-confirm>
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
        panelConfig: {},
      };
    },
    computed: {
      deductTip() {
        return this.form.productList?.length
          ? `提示: ${this.listData
              .filter((item) => this.form.productList.includes(item.productId))
              .map((item) => item.accountName)
              .join('、')}，已经减免本月违约金 ${this.form.deductAmount} 元`
          : '';
      },
    },
    async created() {
      this.form = {
        isAnnualPayment: false,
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
        const { chargeObjectId, chargeObjectType } = this.chargeDetails[0] ?? this.form;
        const requestParam = await pApi.pay(
          {
            chargeDetails: this.chargeDetails.map((i) => ({
              ...i,
              // 减免本月违约金的总金额要减去减免金额
              amount:
                i.isPayPenal && this.form.productList?.includes(i.productId)
                  ? this.Big(i.amount).minus(i.deductAmount).toNumber()
                  : i.amount,
              deductAmount: undefined, // 违约金减免金额叫这个，年缴费减免金额也叫这个，这里违约金减免不要传这个
            })),
            chargeObjectId,
            chargeObjectType,
            customerId: this.form.customerId,
            customerType: this.form.customerType,
            projectId: this.form.projectId,
            remark: this.form.remark,
            payChannel: this.form.payChannel,
            chargeChannel: this.form.chargeChannel,
            productList: this.form.productList, // 减免本月违约金收费项
            isAnnualPayment: this.form.isAnnualPayment, // 是否年缴费
            receiptRemark: this.form.receiptRemark, // 收据摘要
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
        const [configRules, panelConfig, deductList, res] = await Promise.all([
          fetch({ id: this.form.projectId }, 'getConfigByProjectId'),
          fetch({ projectId: this.form.projectId }, 'getPenalConfigByProjectId'),
          fetch(
            {
              projectId: this.form.projectId,
              chargeObjectId: this.form.chargeObjectId,
              chargeObjectType: this.form.chargeObjectType,
              customerId: this.form.customerId,
              customerType: this.form.customerType,
            },
            'getDeductAmount'
          ),
          fetch(
            {
              chargeObjectId: this.form.chargeObjectId,
              chargeObjectName: this.form.chargeObjectName,
              chargeObjectType: this.form.chargeObjectType,
              projectId: this.form.projectId,
              customerName: this.form.customerName, // 客户名称
              customerId: this.form.customerId,
              customerType: this.form.customerType,
            },
            'advanceDetailsList'
          ),
        ]);
        // 房间下，可能含有专有产权车位，所以预收账户返回的是个列表
        const _list = (res ?? []).reduce((r, item) => {
          return r.concat(
            (item?.advanceAccounts || []).map((i) => ({
              ...i,
              chargeObjectId: item.chargeObjectId,
              chargeObjectType: item.chargeObjectType,
            }))
          );
        }, []);
        _list.forEach((i) => {
          i.deductAmount = deductList?.find((d) => d.productId === i.productId)?.totalAmount;
        });
        this.panelConfig = panelConfig;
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
<style lang="scss" scoped>
  .deduct-tip {
    font-size: 13px;
    padding: 10px 15px;
    background: rgba(245, 80, 33, 0.05);
    border-radius: 2px;
    color: #f55021;
    line-height: 18px;
  }
</style>
