<template>
  <div class="operate-button">
    <el-button v-permission="'EXPORT'" @click="handleAction('export')">导出客户收费项关联</el-button>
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
