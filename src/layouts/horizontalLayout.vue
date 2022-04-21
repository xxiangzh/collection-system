<template>
  <div class="horizontal-layout">
    <div style="padding: 15px">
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
      <app-main />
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
        const parentIndex = this.$route.matched.length - 2;
        const routes = this.$route.matched[parentIndex].meta.tabsEnum || [];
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

<style>
  .horizontal-layout-menu {
    /* margin-top: -15px; */
  }
</style>
