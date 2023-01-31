<template>
  <div>
    <el-select
      v-if="showSelect"
      :value="form.payChannel"
      @input="(val) => $set(form, 'payChannel', val)"
      @change="(val) => payChannelChange(val)"
      placeholder="请选择"
      style="width: 100%"
    >
      <el-option v-for="item in channelList" :key="item.value" :label="item.label" :value="item.value" />
    </el-select>
    <div
      class="pay-scan-img"
      :style="codeStyle"
      v-loading="qrLoading"
      v-if="showCode && form.payChannel === 'ONLINE_PAY' && form.qrcode"
    >
      <vue-qr :text="form.qrcode" :size="180" />
    </div>
  </div>
</template>

<script>
  import vueQr from 'vue-qr';
  import pApi from '@/api/pay';
  import { useProject } from '@/hooks/event/useProject';

  const isLocalhost = import.meta.env.VITE_MODE_API_KEY === 'localhost';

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
      showCode: {
        // 是否显示二维码，如果不显示二维码的话就和其他一致
        type: Boolean,
        default: true,
      },
      showSelect: {
        // 是否选择框
        type: Boolean,
        default: true,
      },
      codeStyle: {
        type: String,
        default: '',
      },
      noCodeButRequest: {
        // 不显示二维码时是否依旧请求
        type: Boolean,
        default: false,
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
      show(val) {
        !val && this.showCode && this.form.payChannel === 'ONLINE_PAY' && this.$emit('codePayAfter');
      },
    },
    async created() {
      if (this.showSelect) {
        const btnArr = this.$store.state.menu?.buttonData?.[this.$router.currentRoute.path]?.button || [];
        const channelList = await pApi.payChannel({ projectId: this.form.projectId || useProject().projectId });
        this.channelList =
          this.payChannelList || isLocalhost ? channelList : channelList.filter((i) => btnArr?.includes(i.baseCode));
      }
      this.$set(this.form, 'chargeChannel', 'WEB');
      this.$set(this.form, 'payChannel', this.channelList[0]?.value || this.form.payChannel);
      this.payChannelChange(this.form.payChannel);
    },
    methods: {
      payChannelChange(val) {
        if ((this.showCode || (!this.showCode && this.noCodeButRequest)) && val === 'ONLINE_PAY') this.$emit('createQr');
      },
    },
  };
</script>

<style lang="scss" scoped>
  .pay-scan-img {
    margin: 0;
    margin-top: 20px;
  }
</style>
