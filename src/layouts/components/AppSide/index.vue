<template>
  <el-aside
    class="sidebar"
    :class="{ 'simple-sidebar': isCollapse }"
    :style="{
      backgroundColor: defaultSettings.menuBg,
    }"
  >
    <div class="sidebar-logo">
      <img :src="systemInfo.logoUrl" />
      <span v-show="!isCollapse">{{ systemInfo.title }}</span>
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
        :unique-opened="true"
      >
        <sidebar-item
          v-for="route in menuData"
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
  import { mapState } from 'vuex';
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
      ...mapState({
        menuData: (state) => state.menu.menuData,
        systemInfo: (state) => state.menu.systemInfo,
      }),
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
      .el-submenu {
        // 一级
        border-bottom: 1px solid #eee;
        // 子级
        .el-menu {
          .el-submenu {
            // .el-submenu__title {
            //   font-weight: 400;
            // }
            border-bottom: 0px;
          }
        }
      }
      .el-submenu__title,
      .el-menu-item {
        height: 45px;
        line-height: 45px;
        padding: 0px;
        // margin: 0 15px;
        min-width: auto;
        display: flex;
        align-items: center;
        font-size: 14px;
      }

      .is-opened,
      .is-opened .el-menu,
      .is-opened .el-submenu__title,
      .is-opened .el-menu-item {
        background: $menuOpenBg !important;
      }
      .el-submenu__title {
        font-size: 15px;
        font-weight: bolder;
      }
      .el-menu-item.is-active {
        background: $menuActiveBg !important;
      }

      // .el-submenu:hover,
      // .el-submenu:focus,
      .el-submenu__title:hover,
      .el-submenu__title:focus,
      .el-menu-item:hover,
      .el-menu-item:focus {
        background: $menuActiveBg !important;
      }

      .svg-icon,
      img {
        width: 24px !important;
        height: 24px !important;
        margin-right: 5px;
      }
    }

    &-logo {
      height: 60px;
      display: flex;
      align-items: center;
      // justify-content: center;
      border-bottom: 1px solid #eeeeee;
      padding: 0 15px;
      img {
        max-width: 36px;
        max-height: 36px;
        // margin-right: 13px;
        cursor: pointer;
      }
      span {
        margin-left: 15px;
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
