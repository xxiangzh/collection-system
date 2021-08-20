<template>
  <div v-if="!item.meta || !item.meta.hidden">
    <template v-if="isLinkMenu">
      <sidebar-item-link v-if="nodeChild.meta" :to="nodeChild.path">
        <el-menu-item :index="nodeChild.path" class="menu-item">
          <template slot="title">
            <svg-icon v-if="nodeChild.meta.icon" :name="nodeChild.meta.icon" />
            <span v-if="nodeChild.meta.title">{{ nodeChild.meta.title }}</span>
          </template>
        </el-menu-item>
      </sidebar-item-link>
    </template>
    <template v-else>
      <el-submenu :index="item.path" class="menu-submenu">
        <template slot="title">
          <svg-icon v-if="item.meta && item.meta.icon" :name="item.meta.icon" />
          <img v-else-if="item.meta && item.meta.iconUrl" :src="item.meta.iconUrl" />
          <span v-if="item.meta && item.meta.title">{{ item.meta.title }}</span>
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
  import SvgIcon from '@/components/SvgIcon/index.vue';
  import SidebarItemLink from './SidebarItemLink.vue';

  export default {
    name: 'SidebarItem',
    components: {
      [Submenu.name]: Submenu,
      [MenuItem.name]: MenuItem,
      SidebarItemLink,
      SvgIcon,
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
      showingChildNumber() {
        if (this.item.children) {
          const showingChildren = this.item.children.filter((item) => {
            if (item.meta && item.meta.hidden) {
              return false;
            }
            return true;
          });
          return showingChildren.length;
        }
        return 0;
      },
      nodeChild() {
        if (this.showingChildNumber > 1) {
          return null;
        }
        return { ...this.item };
      },
      isLinkMenu() {
        return (
          (this.nodeChild && this.nodeChild.children && this.nodeChild.children.length === 0) ||
          (this.nodeChild && !this.nodeChild.children)
        );
      },
    },
  };
</script>
