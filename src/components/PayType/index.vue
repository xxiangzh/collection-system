<template>
  <div>
    <el-select :value="form.payChannel" @input="(val) => $set(form, 'payChannel', val)" placeholder="请选择" style="width: 100%">
      <el-option
        v-for="item in channelList"
        :key="item.value"
        :label="item.label"
        :value="item.value"
        v-permission="item.permission"
      />
    </el-select>
    <div class="pay-scan-img" v-loading="qrLoading" v-if="showCode && form.payChannel === 'ONLINE_PAY' && form.qrcode">
      <vue-qr :text="form.qrcode" :size="180" />
    </div>
  </div>
</template>

<script>
  import vueQr from 'vue-qr';
  import pApi from '@/api/pay';

  export default {
    props: {
      show: {
        type: Boolean,
        default: false,
      },
      form: {
        type: Object,
        default: () => {
          return {
            payChannel: '',
            qrcode: '',
          };
        },
      },
      payChannelList: {
        default: null,
      },
      qrLoading: {
        type: Boolean,
        default: false,
      },
      isSelectFirst: {
        type: Boolean,
        default: true,
      },
      showCode: {
        // 是否显示二维码，如果不显示二维码的话就和其他一致
        type: Boolean,
        default: true,
      },
    },
    components: {
      vueQr,
    },
    data() {
      return {
        channelList: {},
      };
    },
    watch: {
      'form.payChannel': {
        handler(val) {
          // 生成二维码
          if (this.showCode && val === 'ONLINE_PAY') this.$emit('createQr');
        },
      },
      show(val) {
        !val && this.showCode && this.form.payChannel === 'ONLINE_PAY' && this.$emit('codePayAfter');
      },
    },
    async created() {
      this.channelList = this.payChannelList || (await pApi.payChannel({ projectId: this.form.projectId }));
      this.$set(this.form, 'chargeChannel', 'WEB');
      this.$set(this.form, 'payChannel', this.isSelectFirst ? Object.values(this.channelList)[0]?.value : '');
    },
  };
</script>

<style lang="scss" scoped>
  .pay-scan-img {
    margin: 0;
    margin-top: 20px;
  }
</style>
