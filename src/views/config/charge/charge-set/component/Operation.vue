<template>
  <div class="operate-button">
    <el-button type="primary" @click="handleAction('create-tenant')" icon="el-icon-plus">新建租户设置</el-button>
    <el-button type="primary" @click="handleAction('create-project')" icon="el-icon-plus">新建项目设置</el-button>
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
