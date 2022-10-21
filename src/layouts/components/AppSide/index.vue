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
    // box-shadow: 2px 0px 6px 0px rgba(231, 231, 231, 0.5);
    .sidebar-menu {
      border-right: 0px;
      .el-submenu__icon-arrow {
        right: 0px;
      }
      .el-submenu {
        // 一级父级
        margin: 0 15px;
        border-bottom: 1px solid #eeeeee;
        // 一级title
        .el-submenu__title {
          padding-left: 0px !important;
          &:hover,
          &:focus {
            background: #fff !important;
          }
        }
        // 子级菜单
        .el-menu {
          // 二级sub
          .el-submenu {
            border-bottom: 0px;
            margin: 0 0px;
            &.is-opened {
              border-bottom: 1px solid #eeeeee;
            }
            // 二级title
            .el-submenu__title {
              font-weight: 400;
              font-size: 14px;
              padding-left: 38px !important;
              &:hover,
              &:focus {
                background: #fff !important;
              }
            }
          }
          // 二级链接
          .el-menu-item {
            padding-left: 38px !important;
            &:hover,
            &:focus {
              background: $menuActiveBg !important;
            }
          }
          // 三级
          .el-menu {
            // 三级链接
            .el-menu-item {
              padding-left: 50px !important;
              &:hover,
              &:focus {
                background: $menuActiveBg !important;
              }
            }
          }
        }
      }

      &:last-child {
        .is-opened {
          border-bottom: 0px solid #eeeeee;
        }
      }

      .el-submenu__title:hover,
      .el-submenu__title:focus,
      .el-menu-item:hover,
      .el-menu-item:focus {
        background: $menuActiveBg !important;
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
        font-weight: bolder;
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
        margin-right: 15px;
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
    height: calc(100% - 60px);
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
