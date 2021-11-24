<template>
  <el-dialog
    title="分摊确认"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="402px"
    @close="$emit('input', false)"
  >
    <div class="share_dialog_text"> 确定要手动执行分摊方案么？ </div>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" size="small" @click="$emit('handleConfirm')">确认</el-button>
      <el-button size="small" @click="dialogVisible = false">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  export default {
    name: 'DialogForm',
    data() {
      return {
        dialogVisible: true,
      };
    },
    methods: {},
  };
</script>

<style scoped>
  .share_dialog_text {
    height: 90px;
    line-height: 90px;
    color: #666;
    font-size: 15px;
    margin-left: 40px;
  }
</style>
