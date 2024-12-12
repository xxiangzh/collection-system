<template>
  <div style="height: 100%">
    <iframe
      :src="iframeUrl"
      frameborder="0"
      width="100%"
      height="100%"
      ref="iframe"
      sandbox="allow-same-origin allow-forms allow-scripts allow-downloads allow-popups"
    />
  </div>
</template>

<script lang="jsx">
  import { mapState } from 'vuex';
  import { tmsUrl } from '@/configs/baseUrl';
  import { getToken } from '@/utils/auth';

  export default {
    data() {
      return {};
    },
    // mounted() {
    //   this.$refs.iframe.onload = () => {
    //     // 获取子页面的window对象
    //     const iframeWindow = this.$refs.iframe.contentWindow;

    //     // 控制子页面中的按钮显示和隐藏
    //     this.toggleButtonVisibility(iframeWindow); // 默认显示按钮
    //   };
    // },
    computed: {
      ...mapState('user', ['userData']),
      iframeUrl() {
        if (this.userData.account === 'superadmin' && this.$route.path === '/pm/trade/order/tradeIndex') {
          return `${tmsUrl()}/trade/order/tradeIndex?access_token=${getToken()}&btnPerms=${this.btnPerms}`;
        } else {
          return `${tmsUrl()}${this.$route.path}?access_token=${getToken()}&btnPerms=${this.btnPerms}`;
        }
      },
      btnPerms() {
        const btnArr = this.$store.state.menu?.buttonData?.[this.$router.currentRoute.path]?.button || [];
        console.log(btnArr);
        return btnArr;
      },
    },
    methods: {
      // toggleButtonVisibility(iframeWindow) {
      //   console.log(iframeWindow, 'iframeWindow');
      //   const elements = iframeWindow.document.querySelectorAll('[permCode]');
      //   elements.forEach((element) => {
      //     element.style.display = 'none';
      //   });
      //   this.btnArr.forEach((i) => {
      //     // 选择子页面中的按钮元素
      //     const buttonElements = iframeWindow.document.querySelector(`[permCode="${i}"]`);
      //     // 根据show参数来控制按钮的显示和隐藏
      //     if (buttonElements && buttonElements.length) {
      //       buttonElements.forEach((element) => {
      //         element.style.display = 'block';
      //       });
      //     }
      //   });
      // },
    },
  };
</script>
