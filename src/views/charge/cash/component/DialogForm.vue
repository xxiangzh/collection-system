<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogData.show"
    width="450px"
  >
    <div class="examine-dialog-content">
      <div class="examine-dialog-item">物业项目：{{ dialogData.projectName || '' }}</div>
      <div class="examine-dialog-item">收款时间：{{ dialogData.chargeTime || '' }}</div>
      <!-- <div class="examine-dialog-item">审核条数：</div> -->
      <div class="examine-dialog-item">合计金额：</div>
    </div>
    <span slot="footer" class="flex-center">
      <el-button type="primary" @click="$emit('action', 'save')">确 认</el-button>
      <el-button @click="$set(dialogData, 'show', false)">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  export default {
    name: 'DialogForm',
    props: ['dialogData'],
    data() {
      return {
        dialogVisible: true,
      };
    },
    computed: {},

    methods: {
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.$emit('action', 'save', this.dialogData);
            this.$emit('input', false);
            break;
          case 'cancel':
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
<style lang="scss" scoped>
  .examine-dialog-content {
    padding: 0px 20px;
    .examine-dialog-item {
      font-size: 15px;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #666666;
      line-height: 32px;
    }
  }
</style>
