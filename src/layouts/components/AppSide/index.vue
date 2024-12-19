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
      <span>{{ systemInfo.title }}</span>
    </div>
    <div :class="[{ 'is-active': isActive }, 'hamburger-btn']" @click="toggleClick"></div>
    <el-scrollbar wrap-class="scrollbar-wrapper">
      <el-menu
        class="sidebar-menu"
        mode="vertical"
        :default-active="activeMenu"
        :collapse="isCollapse"
        :collapse-transition="false"
        :background-color="defaultSettings.menuBg"
        :text-color="defaultSettings.menuText"
        :unique-opened="true"
        :active-text-color="defaultSettings.menuActiveText"
      >
        <sidebar-item
          v-if="indexRoute"
          key="indexRoute"
          :item="indexRoute"
          :base-path="indexRoute.path"
          :is-collapse="isCollapse"
          :level="2"
          class="index-menu"
        />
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
  // import bus from '../AppTags/bus';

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
      indexRoute() {
        const route = this.menuData.find((item) => item.code === 'index');
        return (
          route && {
            ...route,
            children: [],
            meta: { ...route.meta, isHidden: false },
          }
        );
      },
    },
    data() {
      return {
        isActive: true,
        defaultSettings,
        logo: defaultSettings.logoUrl,
      };
    },
    methods: {
      toggleClick() {
        // bus.$emit('toggleSideBar', this.isActive);
        this.$emit('toggleSideBar', this.isActive);
        this.isActive = !this.isActive;
      },
    },
  };
</script>
<style lang="scss">
  .sidebar {
    transition: width 0.28s;
    overflow: visible !important;
    .hamburger-btn {
      position: absolute;
      top: 45%;
      right: -11px;
      width: 11px;
      height: 72px;
      background: #8491a4;
      border-radius: 0px 4px 4px 0px;
      cursor: pointer;
      &::after {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) rotate(0deg);
        width: 0;
        height: 0;
        border-style: solid;
        border-width: 5px 0 5px 5px;
        border-color: transparent transparent transparent white;
      }
      &.is-active::after {
        transform: translate(-50%, -50%) rotate(180deg);
      }
    }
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
          // border-bottom: 0px solid #eeeeee;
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
        height: 48px;
        line-height: 48px;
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
        color: #333 !important;
        // font-weight: bolder;
      }
      .el-menu-item.is-active {
        background: $menuActiveBg !important;
        // font-weight: bolder;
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
      height: 52px;
      display: flex;
      align-items: center;
      // justify-content: center;
      border-bottom: 1px solid #eeeeee;
      padding: 0 15px;
      width: 220px;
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

    .el-scrollbar__bar.is-vertical {
      right: 0px;
    }

    .el-scrollbar {
      height: calc(100% - 52px);
    }
  }

  .scrollbar-wrapper {
    overflow-x: hidden !important;
  }

  .index-menu {
    .el-menu-item {
      padding: 0 15px !important;
      font-size: 15px !important;
      color: #333 !important;
      position: relative;
      &::after {
        content: '';
        display: block;
        width: calc(100% - 30px);
        height: 1px;
        background: #eeeeee;
        position: absolute;
        left: 15px;
        bottom: 0;
      }
    }
  }
</style>
