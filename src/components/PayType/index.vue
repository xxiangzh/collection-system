<template>
  <div>
    <el-select :value="form.payChannel" @input="(val) => $set(form, 'payChannel', val)" placeholder="请选择" style="width: 100%">
      <el-option
        v-for="item in payChannelList"
        :key="item.value"
        :label="item.label"
        :value="item.value"
        v-permission="item.permission"
      />
    </el-select>
    <div class="pay-scan-img" v-loading="qrLoading" v-if="form.payChannel === 'PAY_PING_PLUS_PLUS' && form.qrcode">
      <vue-qr :text="form.qrcode" :size="180" />
    </div>
  </div>
</template>

<script>
  import vueQr from 'vue-qr';
  import { PAY_CHANNEL } from '@/enums/commonEnum';

  export default {
    props: {
      form: {
        type: Object,
        default: () => {
          return {
            payChannel: '',
            qrcode: '',
            serialNo: '',
          };
        },
      },
      payChannelList: {
        type: Object,
        default: () => PAY_CHANNEL,
      },
      qrLoading: {
        type: Boolean,
        default: false,
      },
      isSelectFirst: {
        type: Boolean,
        default: true,
      },
    },
    components: {
      vueQr,
    },
    watch: {
      'form.payChannel': {
        handler(val) {
          // 生成二维码
          if (val === 'PAY_PING_PLUS_PLUS') this.$emit('createQr');
        },
      },
    },
    created() {
      this.$set(this.form, 'payChannel', this.isSelectFirst ? Object.values(this.payChannelList)[0].value : '');
      this.$set(this.form, 'chargeChannel', this.form.payChannel === 'PAY_PING_PLUS_PLUS' ? 'WEB_2D_CODE' : 'WEB');
    },
  };
</script>

<style lang="scss" scoped>
  .pay-scan-img {
    margin: 0;
    margin-top: 20px;
  }
</style>
