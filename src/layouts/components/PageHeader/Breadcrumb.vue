<template>
  <el-breadcrumb class="app-breadcrumb" separator="/" v-if="breadcrumbs.length >= 1">
    <transition-group name="breadcrumb">
      <el-breadcrumb-item v-for="(item, index) in breadcrumbs" :key="item.path">
        <span v-if="item.redirect === 'noredirect' || index === breadcrumbs.length - 1" class="no-redirect">{{
          item.meta.title
        }}</span>
        <span v-else class="breadcrumb-parent">{{ item.meta.title }}</span>
      </el-breadcrumb-item>
    </transition-group>
  </el-breadcrumb>
</template>

<script>
  import { compile } from 'path-to-regexp';
  import { Breadcrumb, BreadcrumbItem } from 'element-ui';

  export default {
    components: {
      [Breadcrumb.name]: Breadcrumb,
      [BreadcrumbItem.name]: BreadcrumbItem,
    },
    data() {
      return {
        breadcrumbs: [],
      };
    },
    watch: {
      $route: {
        handler(route) {
          if (route.path.startsWith('/redirect/')) {
            return;
          }
          this.getBreadcrumb();
        },
      },
    },
    created() {
      this.getBreadcrumb();
    },
    methods: {
      getBreadcrumb() {
        let matched = this.$route.matched.filter((item) => item.meta && item.meta.title);
        const first = matched[0];
        if (!this.isDashboard(first)) {
          matched = [{ path: '/dashboard', meta: { title: '' } }].concat(matched);
        }
        this.breadcrumbs = matched.filter((item) => {
          return item.meta && item.meta.title && item.meta.breadcrumb !== false;
        });
      },
      isDashboard(route) {
        const name = route && route.meta && route.meta.title;
        return name === '';
      },
      pathCompile(path) {
        const { params } = this.$route;
        const toPath = compile(path);
        return toPath(params);
      },
      handleLink(item) {
        const { redirect, path } = item;
        if (redirect) {
          this.$router.push(redirect);
          return;
        }
        this.$router.push(this.pathCompile(path));
      },
    },
  };
</script>
<style lang="scss" scoped>
  .el-breadcrumb__inner,
  .el-breadcrumb__inner .breadcrumb-parent {
    font-weight: 400 !important;
    color: #999 !important;
    font-size: 12px;
  }
  .app-breadcrumb.el-breadcrumb {
    display: inline-block;
    font-size: 12px;
    .no-redirect {
      color: #9da1aa !important;
      cursor: text !important;
    }
  }
  .el-breadcrumb__separator {
    font-weight: 400 !important;
  }
</style>
