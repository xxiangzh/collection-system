<template>
  <div class="operate-button">
    <el-button @click="handleAction('create')" type="primary">新增</el-button>
    <el-button @click="() => handleAction('export')">导出</el-button>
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
