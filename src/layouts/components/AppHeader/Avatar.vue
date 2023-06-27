<template>
  <el-dropdown class="el-dropdown" trigger="click" @command="handleCommand">
    <div class="el-dropdown-link"> {{ userName }}<i class="el-icon-caret-bottom"></i> </div>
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
      userName: {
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
  .el-dropdown {
    cursor: pointer;
  }
  .el-dropdown-link {
    color: #252525;
  }
</style>
