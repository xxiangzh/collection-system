<template>
  <div class="horizontal-layout">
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
    <div style="padding: 15px">
      <app-main />
    </div>
  </div>
</template>

<script>
  import { Menu } from 'element-ui';
  import defaultSettings from 'configs/defaultSettings';
  import SidebarItem from './components/AppSide/SidebarItem.vue';
  import { AppMain } from './components';

  function dealRouteData(menuData, path) {
    let Obj = {};
    if (!menuData.length || !path) return {};
    function filter(menuData, path) {
      menuData.forEach((v) => {
        if (v.path === path) {
          Obj = v;
        } else {
          v.children ? filter(v.children, path) : null;
        }
      });
    }
    filter(menuData, path);
    return Obj;
  }

  export default {
    components: {
      [Menu.name]: Menu,
      AppMain,
      SidebarItem,
    },
    computed: {
      routes() {
        const routes = dealRouteData(this.$router.options.routes[0].children, this.$route.meta.parentPath).children || [];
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
  };
</script>
