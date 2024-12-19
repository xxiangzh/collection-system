<template>
  <div
    class="horizontal-layout-container"
    style="flex: 1; display: flex; flex-direction: column"
    :style="{ padding: inHorizontal ? 0 : '15px', 'padding-bottom': 0 }"
  >
    <div
      class="horizontal-layout"
      :style="{ marginBottom: inHorizontal ? '10px' : '0px', paddingBottom: inHorizontal ? '15px' : '0px' }"
    >
      <el-menu
        ref="menu"
        mode="horizontal"
        :default-active="activeMenu"
        :collapse-transition="false"
        :background-color="defaultSettings.menuBg"
        :text-color="defaultSettings.menuText"
        :active-text-color="defaultSettings.horizontalMenuActiveText"
        :class="[inHorizontal ? 'horizontal-sub-menu' : 'horizontal-layout-menu']"
      >
        <sidebar-item v-for="route in routes" :key="route.path" :item="route" :base-path="route.path" />
      </el-menu>
    </div>
    <app-main style="flex: 1" />
  </div>
</template>

<script>
  import { Menu } from 'element-ui';
  import defaultSettings from 'configs/defaultSettings';
  import SidebarItem from './components/AppSide/SidebarItem.vue';
  import { AppMain } from './components';

  export default {
    props: {
      matchedPath: String,
      inHorizontal: Boolean,
    },
    components: {
      [Menu.name]: Menu,
      AppMain,
      SidebarItem,
    },
    computed: {
      routes() {
        const routes = this.getMenuTabs() || [];
        return routes;
      },
      activeMenu() {
        const { path } = this.$route;
        if (!this.routes.find((item) => item.path === path)) {
          const parentIndex = this.$route.matched.length - 2;
          const parent = this.$route.matched[parentIndex];
          return parent?.path;
        }
        return path;
      },
    },
    data() {
      return {
        defaultSettings,
      };
    },
    activated() {
      this.$refs.menu?.updateActiveIndex(this.activeMenu);
    },
    methods: {
      getMenuTabs() {
        const parentIndex = this.$route.matched.length - 2;
        const curPath = this.matchedPath ?? this.$route.matched[parentIndex].path;
        const routeList = this.$store.state.menu.menuData;
        const getPath = (routes) => {
          for (let i = 0; i < routes.length; i++) {
            const route = routes[i];
            if (route.path === curPath) {
              return route;
            }
            if (route.children) {
              const result = getPath(route.children);
              if (result) {
                return result;
              }
            }
          }
        };
        const curChildren = this.$router.getRoutes().filter((i) => i.parent?.path === curPath);
        const roleRouteTab = getPath(routeList).children.map((item) => item.path);
        const newTab = curChildren.filter((item) => {
          return roleRouteTab.includes(item.path);
        });
        return newTab;
      },
    },
  };
</script>

<style lang="scss" scope>
  .horizontal-layout-menu {
    /* margin-top: -15px; */
  }
</style>
