<template>
  <el-dialog
    @close="$emit('input', false)"
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogData.show"
    width="455px"
  >
    <div v-for="(item, index) in tableData" :key="index">
      <div class="itemLine">
        <span class="itemLabel">任务名称</span>
        <span class="itemValue">{{ item.taskName }}</span>
      </div>
      <div class="itemLine">
        <span class="itemLabel">物业项目</span>
        <span class="itemValue">{{ item.projectName }}</span>
      </div>
      <div class="itemLine">
        <span class="itemLabel">异常数据</span>
        <span class="itemValue">{{ item.chargeObjectName }} {{ item.customerName }}</span>
      </div>
      <el-divider v-if="index !== tableData.length - 1" />
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button @click="$emit('input', false)">关闭</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  export default {
    name: 'DialogCheck',
    props: {
      dialogData: {
        type: Object,
        default: () => ({}),
      },
    },
    data() {
      return {
        tableData: [],
      };
    },
    async created() {
      this.tableData = this.dialogData.data;
    },
  };
</script>
<style lang="scss" scoped>
  .normal-dialog {
    ::v-deep .el-dialog__body {
      padding: 20px;
      max-height: 500px;
      overflow-y: scroll;
    }
    .itemLine {
      margin-bottom: 15px;
    }
    .itemLabel {
      color: $--color-text-regular;
    }
    .itemValue {
      color: $--color-text-primary;
      margin-left: 48px;
    }
  }
</style>
