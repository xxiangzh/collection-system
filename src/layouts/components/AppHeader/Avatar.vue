<template>
  <el-dropdown class="avatar-container right-menu-item hover-effect" trigger="click" @command="handleCommand">
    <div class="avatar-wrapper">
      <!-- <img
        :src="avatar"
        class="user-avatar"
      /> -->
      <slot>
        <i class="el-icon-user-solid" />
      </slot>
    </div>
    <el-dropdown-menu slot="dropdown">
      <el-dropdown-item v-for="(item, index) in operate" :key="index" :command="item">
        {{ item }}
      </el-dropdown-item>
    </el-dropdown-menu>
  </el-dropdown>
</template>
<script>
  import { Dropdown, DropdownMenu, DropdownItem } from 'element-ui';

  export default {
    name: 'Avatar',
    components: {
      [Dropdown.name]: Dropdown,
      [DropdownMenu.name]: DropdownMenu,
      [DropdownItem.name]: DropdownItem,
    },
    props: {
      avatar: {
        type: String,
        default: '',
      },
      operate: {
        type: Array,
        default: () => [],
      },
    },
    methods: {
      handleCommand(command) {
        this.$emit('click', command);
      },
    },
  };
</script>
<style lang="scss" scoped>
  .avatar-container {
    margin-right: 20px;
    .avatar-wrapper {
      margin-top: 5px;
      position: relative;
      display: flex;
      align-items: center;
      .user-avatar {
        cursor: pointer;
        width: 40px;
        height: 40px;
        border-radius: 10px;
      }
      .el-icon-user-solid {
        position: relative;
        top: -2px;
        vertical-align: middle;
        font-size: 16px;
      }
    }
  }
  .right-menu-item {
    display: inline-block;
    height: 100%;
    font-size: 18px;
    color: #5a5e66;
    &.hover-effect {
      cursor: pointer;
      display: flex;
      align-items: center;
      transition: background-color 0.3s;
      &:hover {
        background-color: rgba(0, 0, 0, 0.025);
      }
    }
    &::before {
      content: '';
      padding-left: 11px;
    }
    &::after {
      content: '';
      padding-right: 6px;
    }
  }
</style>
