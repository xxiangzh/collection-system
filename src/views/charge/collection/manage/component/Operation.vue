<template>
  <div class="operate-button">
    <el-button @click="() => handleAction('export')">导出托收清单</el-button>
  </div>
</template>
<!-- v-permission="'EXPORT'" -->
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
