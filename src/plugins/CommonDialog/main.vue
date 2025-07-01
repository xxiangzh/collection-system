<template>
  <el-drawer
    v-if="dialogType === 'drawer'"
    ref="dialog"
    class="normal-dialog common-dialog"
    :title="title"
    :size="width"
    :visible.sync="visible"
    :direction="direction"
    :close-on-press-escape="false"
    :wrapperClosable="false"
    @closed="closed"
    append-to-body
  >
    <component v-if="rendered && contentComponent" :is="contentComponent" ref="contentComponent"></component>
    <CommonDialogFooter v-if="showFooter">
      <span class="flex-center">
        <el-button type="primary" @click="handleConfirm" :disabled="loading" v-if="showConfirmBtn">
          {{ confirmBtnText }}
        </el-button>
        <el-button @click="handleClose" v-if="showCancelBtn">{{ cancelBtnText }}</el-button>
      </span>
    </CommonDialogFooter>
  </el-drawer>
  <el-dialog
    v-else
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
      <component v-if="rendered && contentComponent" :is="contentComponent" ref="contentComponent"></component>
    </div>
    <span v-if="showFooter" slot="footer" class="flex-center">
      <el-button type="primary" @click="handleConfirm" :disabled="loading" v-if="showConfirmBtn">{{ confirmBtnText }}</el-button>
      <el-button @click="handleClose" v-if="showCancelBtn">{{ cancelBtnText }}</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { Drawer } from 'element-ui';

  export default {
    components: { [Drawer.name]: Drawer },
    provide() {
      return {
        parentDialog: this,
      };
    },
    props: {
      title: String,
      width: String,
      direction: {
        type: String,
        default: 'rtl',
      },
      showFooter: {
        type: Boolean,
        default: true,
      },
      minHeight: {
        type: Number,
        default: 0,
      },
      afterClose: Function,
      dialogType: {
        type: String,
        default: 'dialog',
      },
      confirmBtnText: {
        type: String,
        default: '确认',
      },
      cancelBtnText: {
        type: String,
        default: '关闭',
      },
      onConfirm: Function,
      onConfirmLoading: Function,
      showConfirmBtn: {
        type: Boolean,
        default: false,
      },
      showCancelBtn: {
        type: Boolean,
        default: true,
      },
    },

    data() {
      return {
        loading: false,
        rendered: false,
        visible: true,
        contentComponent: null,
      };
    },
    mounted() {
      setTimeout(
        () => {
          this.rendered = true;
        },
        this.dialogType === 'drawer' ? 300 : 0
      );
    },

    methods: {
      handleClose() {
        this.visible = false;
      },
      closed() {
        this.$destroy();
        this.afterClose?.();
      },
      async handleConfirm() {
        this.onConfirm?.();
        if (this.onConfirmLoading) {
          this.loading = true;
          try {
            await this.onConfirmLoading();
          } finally {
            this.loading = false;
          }
        }
      },
    },
    beforeDestroy() {},
  };
</script>
<style lang="scss">
  .common-dialog {
    .el-drawer__body,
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

    .el-drawer__header {
      padding: 15px 20px;
      background: #fff;
      box-shadow: 0px 1px 0px 0px #eeeeee;
      margin-bottom: 0;
      color: #333;
      font-size: 18px;
      font-weight: 600;
    }
  }
</style>
