<!--
 * @Author: your name
 * @Date: 2021-09-23 17:43:18
 * @LastEditTime: 2021-11-01 10:59:02
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\layouts\components\AppSide\SidebarItem.vue
-->
<template>
  <div v-if="!item.meta || !item.meta.isHidden">
    <template v-if="isLinkMenu">
      <sidebar-item-link v-if="nodeChild.meta" :to="nodeChild.path">
        <el-menu-item :index="nodeChild.path" class="menu-item">
          <template slot="title">
            <img v-if="nodeChild.meta.icon" :src="nodeChild.meta.icon" />
            <!-- <svg-icon v-if="nodeChild.meta.icon" :name="nodeChild.meta.icon" class="svg-icon" /> -->
            <span v-if="nodeChild.meta.title">{{ nodeChild.meta.title }}</span>
          </template>
        </el-menu-item>
      </sidebar-item-link>
    </template>
    <template v-else>
      <el-submenu :index="item.path" class="menu-submenu">
        <template slot="title">
          <img v-if="item.meta && item.meta.icon" :src="item.meta.icon" />
          <!-- <svg-icon v-if="item.meta.icon" :name="item.meta.icon" class="svg-icon" /> -->
          <img v-else-if="item.meta && item.meta.iconUrl" :src="item.meta.iconUrl" />
          <span v-if="item.meta && item.meta.title" class="menu-title">{{ item.meta.title }}</span>
          <div class="collapsed-text" v-if="shortTitles && shortTitles[item.path]">{{ shortTitles[item.path] }}</div>
          <!-- 添加这个自定义的span -->
        </template>
        <template v-if="item.children">
          <sidebar-item v-for="child in item.children" :key="child.path" :item="child" :is-collapse="isCollapse" />
        </template>
      </el-submenu>
    </template>
  </div>
</template>

<script>
  import { Submenu, MenuItem } from 'element-ui';
  // import SvgIcon from '@/components/SvgIcon/index.vue';
  import SidebarItemLink from './SidebarItemLink.vue';

  export default {
    name: 'SidebarItem',
    components: {
      [Submenu.name]: Submenu,
      [MenuItem.name]: MenuItem,
      SidebarItemLink,
      // SvgIcon,
    },
    props: {
      item: {
        type: Object,
        default: () => {},
      },
      isCollapse: {
        type: Boolean,
        default: false,
      },
    },
    computed: {
      horizontalType() {
        return (
          this.item.meta?.type === 'horizontal' ||
          this.$router?.getRoutes().find((i) => i.path === this.item.path)?.meta?.type === 'horizontal'
        );
      },
      showingChildNumber() {
        if (this.item.children) {
          const showingChildren = this.item.children.filter((item) => {
            if (item.meta && item.meta.isHidden) {
              return false;
            }
            return true;
          });
          return showingChildren.length;
        }
        return 0;
      },
      nodeChild() {
        if (this.showingChildNumber > 1 && !this.horizontalType) {
          return null;
        }
        return { ...this.item };
      },
      isLinkMenu() {
        return (
          (this.nodeChild && this.nodeChild.children && this.nodeChild.children.length === 0) ||
          (this.nodeChild && !this.nodeChild.children) ||
          (this.nodeChild && this.nodeChild.children && this.nodeChild.children.length > 0 && this.horizontalType)
        );
      },
      shortTitles() {
        return this.$store.state.menu.shortTitles;
      },
    },
  };
</script>

<style lang="scss">
  .collapsed-text {
    display: none; /* 默认隐藏 */
    font-size: 14px;
    font-weight: 400;
  }

  .el-menu--popup {
    padding: 0px !important;
    .el-menu-item {
      height: 48px;
      line-height: 48px;
      &:hover {
        background: $menuActiveBg !important;
      }
    }
  }
  // 收缩菜单样式
  .simple-sidebar {
    .el-menu--collapse {
      width: auto;
    }
    .el-submenu {
      overflow: hidden;
      & > .el-submenu__title {
        padding: 10px 0px !important;
        height: auto !important;
        flex-wrap: wrap;
        justify-content: center;
        line-height: 21px !important;
        .el-submenu__icon-arrow {
          display: none;
        }

        & > span {
          display: none;
        }
        .svg-icon {
          margin: auto;
        }
        img {
          margin: auto;
        }
        .collapsed-text {
          display: block; /* 默认隐藏 */
        }
      }
    }
  }
</style>
