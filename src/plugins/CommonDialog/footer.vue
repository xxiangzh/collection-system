<template>
  <div>
    <div style="height: 65px"></div>
    <div class="el-dialog__footer" :class="{ 'is-fixed': parentDialog.isFixed }" :style="parentDialog.headerOrfooterStyle">
      <slot></slot>
    </div>
  </div>
</template>

<script>
  export default {
    inject: {
      parentDialog: {
        default: {},
      },
    },
    methods: {
      handleClose() {
        this.parentDialog.handleClose?.();
      },
    },
  };
</script>

<style lang="scss" scoped>
  .el-dialog__footer {
    z-index: 1000;
    position: absolute;
    width: 100%;
    left: 0;
    bottom: 0;
    background: #fff;
  }
</style>
