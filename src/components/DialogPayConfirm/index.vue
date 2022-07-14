<template>
  <el-dialog
    @close="$emit('input', false)"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog pay"
    :visible.sync="dialogVisible"
    width="514px"
    append-to-body
  >
    <div>
      <div class="mb-20 pay-tip">
        <svg-icon name="warning"></svg-icon>
        <span v-if="form.payChannel === 'PAY_PING_PLUS_PLUS'">请将如下收款码出示给客户，尽快完成支付</span>
        <span v-else>确认已收取以下金额的现金吗？</span>
      </div>
      <ul class="pay-detail">
        <li><span class="mr-20">物业项目</span>{{ form.projectName }}</li>
        <li v-if="form.customerName || form.renterName"
          ><span class="mr-20">客户名称</span>{{ form.customerName || form.renterName }}</li
        >
        <li v-if="form.chargeObjectName || form.plateNo"
          ><span class="mr-20">计费对象</span>{{ form.chargeObjectName || form.plateNo }}</li
        >
        <li>
          <span class="mr-20">收款金额</span>
          <span class="pay-detail-num">{{ form.chargeAmount || form.amount }}</span>
          <span> 元</span>
        </li>
        <li v-if="form.payChannel === 'PAY_PING_PLUS_PLUS'"><span class="mr-20">支付单号</span>{{ form.serialNo }}</li>
        <li style="display: flex; align-items: baseline">
          <span class="mr-20">缴费方式</span>
          <payType
            :form.sync="form"
            :qrLoading="qrLoading"
            :payChannelList="payChannelList"
            :isSelectFirst="isSelectFirst"
            @createQr="$emit('createQr')"
          />
        </li>
      </ul>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button
        type="primary"
        :disabled="!form.payChannel"
        @click="$emit('pay')"
        v-if="form.payChannel !== 'PAY_PING_PLUS_PLUS'"
        v-preventReClick
        >确定</el-button
      >
      <el-button @click="$emit('input', false)">返回</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import payType from '@/components/PayType/index.vue';

  export default {
    name: 'DialogPayConfirm',
    props: {
      payForm: {
        type: Object,
        default: () => {},
      },
      qrLoading: {
        type: Boolean,
        default: false,
      },
      payChannelList: {
        type: Object,
      },
      isSelectFirst: {
        type: Boolean,
        default: true,
      },
    },
    components: {
      payType,
    },
    data() {
      return {
        dialogVisible: true,
        form: {},
      };
    },
    computed: {
      dialogTitle() {
        let title = '收款确认';
        switch (this.form.payChannel) {
          case 'PAY_PING_PLUS_PLUS':
            title = '扫码支付';
            break;
          case 'CASH_MONEY':
            title = '现金收款';
            break;
          case 'TRANSFER':
            title = '转账收款';
            break;
          case 'CASH_CHINA_BANK_POS':
            title = 'POS支付';
            break;
          default:
            break;
        }
        return title;
      },
    },
    created() {
      this.form = this.payForm;
    },
  };
</script>

<style lang="scss" scoped>
  .pay {
    &-scan-img {
      width: 180px;
      height: 180px;
      margin: auto;
    }
    &-detail {
      padding: 30px;
      background: #f3f6fb;
      border-radius: 2px;
      font-size: 14px;
      color: #1b355a;
      li {
        margin-bottom: 30px;
        &:last-child {
          margin-bottom: 0px;
        }
      }
      &-num {
        font-size: 18px;
        color: #f55023;
        font-weight: bolder;
      }
    }
    &-tip {
      color: #1b355a;
      font-size: 15px;
      font-weight: bolder;
    }
  }
</style>
