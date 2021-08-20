<template>
  <el-aside
    class="sidebar"
    :class="{ 'simple-sidebar': isCollapse }"
    :style="{
      backgroundColor: defaultSettings.menuBg,
    }"
  >
    <div class="sidebar-logo" v-show="!isCollapse">
      <!-- <img :src="logo" /> -->
      <span>{{ defaultSettings.title }}</span>
    </div>
    <el-scrollbar wrap-class="scrollbar-wrapper">
      <el-menu
        class="sidebar-menu"
        mode="vertical"
        :default-active="activeMenu"
        :collapse="isCollapse"
        :collapse-transition="false"
        :background-color="defaultSettings.menuBg"
        :text-color="defaultSettings.menuText"
        :active-text-color="defaultSettings.menuActiveText"
      >
        <sidebar-item
          v-for="route in routes"
          :key="route.path"
          :item="route"
          :base-path="route.path"
          :is-collapse="isCollapse"
          :level="2"
        />
      </el-menu>
    </el-scrollbar>
  </el-aside>
</template>

<script>
  import { Aside, Menu, Scrollbar } from 'element-ui';
  import defaultSettings from 'configs/defaultSettings';
  import SidebarItem from './SidebarItem.vue';
  import 'element-ui/lib/theme-chalk/icon.css';

  export default {
    components: {
      [Aside.name]: Aside,
      [Scrollbar.name]: Scrollbar,
      [Menu.name]: Menu,
      SidebarItem,
    },
    props: {
      isCollapse: {
        type: Boolean,
        default: false,
      },
    },
    computed: {
      routes() {
        return this.$router.options.routes[0].children;
      },
      activeMenu() {
        const { meta, path } = this.$route;
        return meta.activeMenu ? meta.activeMenu : path;
      },
    },
    data() {
      return {
        defaultSettings,
        logo: defaultSettings.logoUrl,
      };
    },
  };
</script>
<style lang="scss">
  .sidebar {
    transition: width 0.28s;
    box-shadow: 2px 0px 6px 0px rgba(231, 231, 231, 0.5);
    .sidebar-menu {
      border-right: 0px;
      .el-submenu__title,
      .el-menu-item {
        height: 40px;
        line-height: 40px;
        margin: 4px 0px 4px 0px;
        border-left: 3px solid rgba(0, 0, 0, 0);
        display: flex;
        align-items: center;
      }

      .is-opened,
      .is-opened .el-menu,
      .is-opened .el-submenu__title,
      .is-opened .el-menu-item {
        background: $menuOpenBg !important;
      }

      .el-menu-item.is-active {
        background: $menuActiveBg !important;
        border-right: 4px solid $menuActiveBorderColor;
      }

      .el-submenu__title:hover,
      .el-submenu__title:focus,
      .el-menu-item:hover,
      .el-menu-item:focus {
        background: $menuActiveBg !important;
      }

      .svg-icon {
        width: 16px;
        height: 16px;
        margin-right: 5px;
      }
    }

    &-logo {
      height: 60px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-bottom: 1px solid #eeeeee;
      img {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        margin-right: 13px;
        width: 159px;
        height: 41px;
        cursor: pointer;
        margin-right: 8px;
      }
      span {
        font-size: 18px;
        color: $logoTitleColor;
        font-weight: bold;
      }
    }
  }

  .scrollbar-wrapper {
    overflow-x: hidden !important;
  }

  .el-scrollbar__bar.is-vertical {
    right: 0px;
  }

  .el-scrollbar {
    height: 100%;
  }

  // 收缩菜单样式
  .simple-sidebar {
    .el-menu--collapse {
      width: auto;
    }
    .el-submenu {
      overflow: hidden;
      & > .el-submenu__title {
        padding: 0px !important;

        .el-submenu__icon-arrow {
          display: none;
        }

        & > span {
          display: none;
        }
        .svg-icon {
          margin: auto;
        }
      }
    }
  }
</style>
