<template>
  <el-header>
    <breadcrumb v-if="showBreadcrumb"></breadcrumb>
    <h1 class="page-title" v-if="!isHiddenTitle">{{ pageTitle.meta.title }}</h1>
  </el-header>
</template>

<script>
  import { Header } from 'element-ui';
  import Breadcrumb from './Breadcrumb.vue';

  export default {
    name: 'pageHeader',
    components: {
      [Header.name]: Header,
      Breadcrumb,
    },
    data() {
      return {
        showBreadcrumb: true,
        pageTitle: {
          meta: {
            title: '',
          },
        },
        isHiddenTitle: false,
      };
    },
    watch: {
      $route: {
        handler(route) {
          this.pageTitle = this.$route.matched[this.$route.matched.length - 1];
          this.isHiddenTitle = route.meta.isHiddenTitle;
        },
      },
    },
    created() {
      this.pageTitle = this.$route.matched[this.$route.matched.length - 1];
      this.isHiddenTitle = this.$route.meta.isHiddenTitle;
    },
  };
</script>
<style lang="scss" scoped>
  .page-title {
    font-size: 18px;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 600;
    color: #1b355a;
    line-height: 28px;
    margin-top: 8px;
  }
</style>
