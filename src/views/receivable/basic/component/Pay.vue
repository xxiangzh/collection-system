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
    <div v-loading="isLoading">
      <div class="mb-20 pay-tip">
        <svg-icon name="warning"></svg-icon>
        <span v-if="isScan">请将如下收款码出示给客户，尽快完成支付</span>
        <span v-else>确认已收取以下金额的现金吗？</span>
      </div>
      <ul class="pay-detail">
        <li><span class="mr-20">物业项目</span>{{ form.projectName }}</li>
        <li><span class="mr-20">客户名称</span>{{ form.ownerName }}</li>
        <li><span class="mr-20">收费对象</span>{{ form.buildFloorRoom }}</li>
        <li
          ><span class="mr-20">收款金额</span><span class="pay-detail-num">{{ form.amount }}</span
          >元</li
        >
        <li v-if="isScan"><span class="mr-20">支付单号</span>{{ form.orderNo }}</li>
        <div class="pay-scan-img" v-if="isScan"><img width="100%" height="100%" v-qrcode="qrcode" /></div>
      </ul>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-if="!isScan">确定</el-button>
      <el-button @click="handleClick('cancel')">返回</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import QRCode from 'qrcode';
  import { omsReq } from '../service/interactors.js';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        form: {
          projectName: '',
          ownerName: '',
          buildFloorRoom: '',
          orderNo: '',
          amount: '',
        },
        qrcode: '',
        isLoading: false,
      };
    },
    directives: {
      async qrcode(el, binding) {
        el.src = await QRCode.toDataURL(binding.value);
      },
    },
    computed: {
      dialogTitle() {
        let title = '';
        switch (this.form.type) {
          case 'isWxScan':
            title = '微信扫码收款';
            break;
          case 'isAlipayScan':
            title = '支付宝扫码收款';
            break;
          case 'isCashPay':
            title = '现金收款';
            break;
          default:
            break;
        }
        return title;
      },
      isScan() {
        return ['isWxScan', 'isAlipayScan'].includes(this.form.type);
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
      };
      // 扫码收款需要调oms
      if (this.isScan) {
        this.isLoading = true;
        const data = await omsReq(JSON.stringify(this.form.payRequestParam));
        this.form.orderNo = data.orderNo;
        this.qrcode = data.credential[this.form.payRequestParam.paySubChannel];
        this.isLoading = false;
      }
    },
    methods: {
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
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
