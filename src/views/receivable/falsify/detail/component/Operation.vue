<template>
  <div class="operate-button">
    <el-button type="primary" @click="handleAction('batch-reduction')">批量违约金减免</el-button>
  </div>
</template>

<script>
  export default {
    name: 'Operation',
    methods: {
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('action', evName);
      },
    },
  };
</script>
