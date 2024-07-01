<template>
  <el-dialog
    ref="dialog"
    :title="title"
    :width="width"
    lock-scroll
    class="normal-dialog common-dialog"
    :visible.sync="visible"
    @closed="closed"
    append-to-body
  >
    <div :style="{ minHeight: minHeight + 'px' }">
      <component v-if="rendered && contentComponent" :is="contentComponent"></component>
    </div>
    <span v-if="showFooter" slot="footer" class="flex-center">
      <el-button @click="handleClose">关闭</el-button>
    </span>
  </el-dialog>
</template>

<script>
  export default {
    provide() {
      return {
        parentDialog: this,
      };
    },
    props: {
      title: String,
      width: String,
      showFooter: {
        type: Boolean,
        default: true,
      },
      minHeight: {
        type: Number,
        default: 0,
      },
      afterClose: Function,
    },

    data() {
      return {
        loading: true,
        rendered: false,
        visible: true,
        contentComponent: null,
      };
    },
    created() {},
    mounted() {
      this.rendered = true;
    },

    methods: {
      async handleClick(type) {
        switch (type) {
          case '':
            break;
          default:
            break;
        }
      },
      handleClose() {
        this.visible = false;
      },
      closed() {
        this.$destroy();
        this.afterClose?.();
      },
    },
    beforeDestroy() {},
  };
</script>
<style lang="scss">
  .common-dialog {
    .el-dialog__body {
      padding: 15px 20px !important;
    }
    .search-form {
      padding: 0 20px 0 20px;
      margin: 0 -20px 1px;
      box-shadow: 0px 1px 0px 0px #eeeeee;
    }
    .table-content {
      padding: 15px 0 0;
    }
  }
</style>
