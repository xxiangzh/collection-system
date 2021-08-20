<template>
  <el-header>
    <breadcrumb v-if="showBreadcrumb"></breadcrumb>
    <!-- <h1 class="page-title">{{pageTitle}}</h1> -->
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
        pageTitle: '',
      };
    },
    watch: {
      $route: {
        handler(route) {
          this.pageTitle = route.meta.title;
        },
      },
    },
    created() {
      this.pageTitle = this.$route.meta.title;
    },
  };
</script>
<style lang="scss" scoped>
  .page-title {
    font-size: 20px;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 600;
    color: rgba(0, 0, 0, 0.85);
    line-height: 28px;
    margin-top: 8px;
  }
</style>
