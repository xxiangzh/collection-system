<template>
  <div class="operate-button">
    <el-button @click="handleAction('offer')">批量报盘</el-button>
    <el-button @click="handleAction('counteroffer')">批量回盘</el-button>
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
