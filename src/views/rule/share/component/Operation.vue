<template>
  <div class="operate-button">
    <el-button type="primary" @click="handleAction('create')">+ 新建</el-button>
    <el-button>导出</el-button>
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
