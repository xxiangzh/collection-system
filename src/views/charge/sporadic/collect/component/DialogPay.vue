<template>
  <el-dialog
    @close="handleClick('cancel')"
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
        <li><span class="mr-20">客户名称</span>{{ form.customerName }}</li>
        <li><span class="mr-20">计费对象</span>{{ form.chargeObjectName }}</li>
        <li
          ><span class="mr-20">收款金额</span><span class="pay-detail-num">{{ form.chargeAmount }}</span
          >元</li
        >
        <li v-if="form.payChannel === 'PAY_PING_PLUS_PLUS'"><span class="mr-20">支付单号</span>{{ form.serialNo }}</li>
        <div class="pay-scan-img" v-if="form.payChannel === 'PAY_PING_PLUS_PLUS'"
          ><vue-qr :text="form.qrCode" :size="160" :margin="10"></vue-qr
        ></div>
      </ul>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-if="form.payChannel !== 'PAY_PING_PLUS_PLUS'" v-preventReClick
        >确定</el-button
      >
      <el-button @click="handleClick('cancel')">返回</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import vueQr from 'vue-qr';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    components: {
      vueQr,
    },
    data() {
      return {
        dialogVisible: true,
        form: {
          qrCode: '暂无数据',
        },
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
          case 'TIANDING_PAY':
            title = '移动支付';
            break;
          case 'TIANDING_BALANCE':
            title = '余额支付';
            break;
          case 'TIANDING_PAYEE':
            title = '田丁代付';
            break;
          case 'POS_WECHAT':
            title = 'POS机-微信';
            break;
          case 'POS_ALIPAY':
            title = 'POS机-支付宝';
            break;
          case 'POS_SCAN':
            title = 'POS机-刷卡';
            break;
          default:
            break;
        }
        return title;
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
      };
    },
    methods: {
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.$emit('pay');
            this.$emit('input', false);
            break;
          case 'cancel':
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss">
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
