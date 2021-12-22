<template>
  <el-dialog
    @close="$emit('input', false)"
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogData.show"
    width="450px"
  >
    <div class="examine-dialog-content">
      <div class="examine-dialog-item">业务单据号：{{ dialogData.no || '-' }}</div>
      <div class="examine-dialog-item">退款类型：{{ dialogData.businessTypeText || '-' }}</div>
      <div class="examine-dialog-item">实收金额：{{ dialogData.data.length || '-' }}</div>
      <div class="examine-dialog-item">退款金额：{{ dialogData.collectAmount || '-' }}</div>
      <div class="examine-dialog-item">备注：{{ dialogData.remark || '-' }}</div>
    </div>
    <span slot="footer" class="flex-center">
      <el-button type="primary" @click="handleClick('APPROVED')">确认退款</el-button>
      <el-button @click="handleClick('REJECTED')">驳回退款</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import { confirmRefundFn } from '../service/interactors';

  export default {
    name: 'DialogForm',
    props: {
      dialogData: {
        type: Object,
        default: () => ({}),
      },
    },
    data() {
      return {};
    },

    methods: {
      ...mapActions('table', ['getTableData']),
      // 处理表单点击事件
      async handleClick(type) {
        const params = {
          confirmResult: type,
          remark: this.dialogData.remark,
          serialNos: [this.dialogData.no],
        };
        await confirmRefundFn(params);
        this.getTableData();
        this.$emit('input', false);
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
