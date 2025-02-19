<template>
  <div class="dashboard" :class="{ showFrame }" v-loading="loading">
    <template v-if="showFrame">
      <iframe v-if="!loading" :src="iframeUrl" frameborder="0" width="100%" height="100%" style="height: 100%" />
    </template>
    <div class="welcome" v-else>
      <h1>Welcome！</h1>
      <h2>欢迎使用{{ systemInfo.title }}</h2>
    </div>
  </div>
</template>

<script>
  import { mapState } from 'vuex';
  // import jsonp from 'fetch-jsonp';
  import bgImg from '@/assets/index.png';
  import { DOMAIN_NAME } from './report/basic/constant/list.jsx';
  import Api from './report/basic/service/api';
  import { setFineToken } from '@/utils/auth';

  export default {
    data() {
      return {
        bgImg,
        loading: false,
        showFrame: false,
        iframeUrl: '',
        employeeData: {},
      };
    },
    computed: {
      ...mapState({
        systemInfo: (state) => state.menu.systemInfo,
      }),
    },
    async created() {
      const url = this.$store.state.menu.flatMenuData.find((item) => item.code === '/index/report')?.path;
      if (url) {
        this.showFrame = true;
        this.loading = true;
        await this.simulateLogin();
        this.loading = false;
        this.iframeUrl = `${DOMAIN_NAME}${url}${url.indexOf('?') === -1 ? '?' : '&'}id=${this.employeeData.id}&tenantId=${
          this.employeeData.tenantId
        }`;
      }
    },
    methods: {
      async simulateLogin() {
        // 请求获取登录信息，并跨域请求模拟登录
        try {
          const { data } = await Api.portalApi({}, 'employeeMsg');
          this.employeeData = {
            ...data,
            // 固定用管理员账户登录
            // employeeNo: '21091702',
            // systemUserPwd: '7t1eubir',
          };
          // const url = `${DOMAIN_NAME}/webroot/decision/login/cross/domain?fine_username=${this.employeeData.employeeNo}&fine_password=${this.employeeData.systemUserPwd}&validity=-1`;
          // const res = await jsonp(url, {
          //   timeout: 3000,
          // });
          // const { status, errorMsg, accessToken } = await res.json();
          // if (status === 'fail') {
          //   return this.$message.error(errorMsg);
          // }
          // setFineToken(accessToken);

          if (data.token) {
            setFineToken(data.token);
          }
        } catch {
          this.$message.error('超时或服务器其他错误');
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  .dashboard {
    height: calc(100vh - 130px);
    background: #fff url('@/assets/index.png') no-repeat;
    background-size: 100% 100%;
    &.showFrame {
      background: transparent;
      padding-bottom: 10px;
    }
    .welcome {
      position: absolute;
      left: 65%;
      top: 50%;
      h1 {
        font-size: 45px;
        font-weight: bold;
        color: #333333;
        margin-bottom: 30px;
      }
      h2 {
        font-size: 28px;
        color: #666666;
      }
    }
  }
</style>
