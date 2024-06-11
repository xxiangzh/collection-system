<template>
  <div class="button-item">
    <el-button
      v-if="(!button.children || button.children.length === 0) && button.group !== 'upload'"
      v-bind="button"
      v-on="button"
      >{{ button.name }}</el-button
    >
    <el-upload
      v-else-if="(!button.children || button.children.length === 0) && button.group === 'upload'"
      action="#"
      :http-request="button.click"
      :show-file-list="false"
      class="el-upload-wrapper"
    >
      <el-button v-bind="button">{{ button.name }}</el-button>
    </el-upload>
    <el-dropdown v-else>
      <el-button v-bind="button">
        {{ button.name }}
        <svg-icon name="arrow_up" size="8" style="vertical-align: middle"></svg-icon>
      </el-button>
      <el-dropdown-menu slot="dropdown" class="button-item-dropdown">
        <el-dropdown-item v-for="child in button.children" :key="child.name" v-bind="child">
          <el-upload v-if="child.group === 'upload'" action="#" :http-request="child.click" :show-file-list="false">
            {{ child.name }}
          </el-upload>
          <div v-else v-on="child">{{ child.name }}</div>
        </el-dropdown-item>
      </el-dropdown-menu>
    </el-dropdown>
  </div>
</template>

<script>
  export default {
    props: {
      item: {
        type: Object,
        default: () => ({}),
      },
    },
    computed: {
      button() {
        const { item } = this;
        if (item.children && item.children.length === 1) {
          if (item.group === 'download') {
            return { ...item.children[0], icon: 'el-icon-download' };
          }
          return item.children[0];
        }
        return item;
      },
    },
  };
</script>

<style lang="scss">
  .button-item-dropdown.el-dropdown-menu {
    padding: 10px 0;
    .el-dropdown-menu__item {
      line-height: 30px;
      &:not(.is-disabled):hover {
        background-color: transparent;
      }
    }
  }
</style>
