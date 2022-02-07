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
        <span v-if="!form.isCashPay">请将如下收款码出示给客户，尽快完成支付</span>
        <span v-else>确认已收取以下金额的现金吗？</span>
      </div>
      <ul class="pay-detail">
        <li style="display: flex"
          ><span class="mr-20" style="white-space: nowrap">物业项目</span><span>{{ form.projectName }}</span></li
        >
        <li style="display: flex"
          ><span class="mr-20" style="white-space: nowrap">客户名称</span><span>{{ form.customerName }}</span></li
        >
        <li style="display: flex; line-height: 1.8"
          ><span class="mr-20" style="white-space: nowrap">收费对象</span><span>{{ form.chargeObjectName }}</span></li
        >
        <li style="display: flex; align-items: center"
          ><span class="mr-20" style="white-space: nowrap">收款金额</span><span class="pay-detail-num">{{ form.amount }}</span
          >元</li
        >
        <li style="display: flex" v-if="!form.isCashPay"
          ><span class="mr-20" style="white-space: nowrap">支付单号</span>{{ form.serialNo }}</li
        >
        <div class="pay-scan-img" v-if="!form.isCashPay"><vue-qr :text="form.qrcode" :size="180"></vue-qr></div>
      </ul>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-if="form.isCashPay" v-preventReClick>确定</el-button>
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
        form: {},
      };
    },
    computed: {
      dialogTitle() {
        return this.form.isCashPay ? '现金收款' : '扫码收款';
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
