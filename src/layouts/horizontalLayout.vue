<template>
  <div class="horizontal-layout">
    <div style="padding: 15px; padding-bottom: 0; flex: 1; display: flex; flex-direction: column">
      <el-menu
        mode="horizontal"
        :default-active="activeMenu"
        :collapse-transition="false"
        :background-color="defaultSettings.menuBg"
        :text-color="defaultSettings.menuText"
        :active-text-color="defaultSettings.menuActiveText"
        class="horizontal-layout-menu"
      >
        <sidebar-item v-for="route in routes" :key="route.path" :item="route" :base-path="route.path" />
      </el-menu>
      <app-main style="flex: 1" />
    </div>
  </div>
</template>

<script>
  import { Menu } from 'element-ui';
  import defaultSettings from 'configs/defaultSettings';
  import SidebarItem from './components/AppSide/SidebarItem.vue';
  import { AppMain } from './components';

  export default {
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
        return path;
      },
    },
    data() {
      return {
        defaultSettings,
      };
    },
    methods: {
      getMenuTabs() {
        const parentIndex = this.$route.matched.length - 2;
        const curPath = this.$route.matched[parentIndex].path;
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

<style>
  .horizontal-layout-menu {
    /* margin-top: -15px; */
  }
</style>
