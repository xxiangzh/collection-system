<template>
  <div class="errPage-container">
    <el-empty :description="enumsType.desc" :image="enumsType.icon" :image-size="300">
      <el-button :type="enumsType.btnType" v-if="enumsType.btnText" @click="enumsType.hanlder">{{ enumsType.btnText }}</el-button>
    </el-empty>
  </div>
</template>

<script>
  import notFound from '@/assets/error_images/404.png';
  import noAccess from '@/assets/error_images/403.png';
  import netWork from '@/assets/error_images/500.png';
  import netError from '@/assets/error_images/net-error.png';
  import noData from '@/assets/error_images/empty.png';

  export default {
    name: 'ErrorPage',
    props: {
      status: {
        type: [String, Number],
        default: 404,
      },
    },
    data() {
      return {
        enumsType: {
          desc: '抱歉，您访问的页面不存在。',
          icon: notFound,
          btnText: '返回首页',
          btnType: 'primary',
          hanlder: () => this.$router.push('/index'),
        },
      };
    },
    beforeRouteEnter(to, from, next) {
      next((ev) => {
        ev.$route.meta.title = to.params.status;
      });
    },
    watch: {
      $route: {
        deep: true,
        handler(newVal) {
          switch (newVal.params.status) {
            case '403':
              this.enumsType = {
                ...this.enumsType,
                desc: '抱歉，您无权访问此页面',
                icon: noAccess,
              };
              break;
            case 'no-data':
              this.enumsType = {
                ...this.enumsType,
                desc: '当前页无数据',
                icon: noData,
                btnText: '刷新',
                hanlder: () => window.location.reload(),
              };
              break;
            case '500':
              this.enumsType = {
                ...this.enumsType,
                desc: '抱歉，服务器报告错误。',
                icon: netWork,
              };
              break;
            case '503':
              this.enumsType = {
                ...this.enumsType,
                desc: '抱歉，您的网络连接已断开，请检查您的网络！',
                icon: netError,
                btnText: '刷新',
                // handler: () => window.history.go(0), // this.$router.go(0)
                hanlder: () => window.location.reload(),
              };
              break;
            default:
              break;
          }
        },
        immediate: true,
      },
    },
  };
</script>

<style lang="scss" scoped>
  .errPage-container {
    background: #fff;
    min-height: calc(100vh - 120px);
    display: flex;
    align-items: center;
    .el-empty {
      margin: 0 auto;
      text-align: center;
    }
  }
</style>
