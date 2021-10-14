<template>
  <div class="operate-button">
    <el-button type="primary" @click="handleAction('batch')">批量关联</el-button>
    <el-button @click="handleAction('batch-cancel')">批量取消关联</el-button>
  </div>
</template>

<script>
  export default {
    name: 'Operation',
    methods: {
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('behavior', evName);
      },
    },
  };
</script>
