<template>
  <el-dialog
    @close="$emit('input', false)"
    title="Logo管理"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="882px"
    top="50px"
  >
    <LogoDetail :showType="'dialog'" typeName="config-receivable-template-logo" />

    <span slot="footer" class="dialog-footer">
      <el-button @click="$emit('input', false)">关闭</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import LogoDetail from '@/views/config/receivable/logo/index.vue';

  export default {
    components: {
      LogoDetail,
    },
    name: 'DialogLogoManage',
    data() {
      return {
        dialogVisible: false,
      };
    },
    created() {
      this.$nextTick(async () => {
        this.dialogVisible = true;
      });
    },
  };
</script>
<style lang="scss" scoped>
  ::v-deep .table-content {
    border-top: none;
    padding-top: 0;
  }
  .normal-dialog ::v-deep .el-dialog__body {
    padding: 10px 25px;
  }
</style>
