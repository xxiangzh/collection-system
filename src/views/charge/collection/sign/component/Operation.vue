<template>
  <div class="operate-button">
    <el-button @click="handleAction('create')" type="primary" icon="el-icon-plus" v-permission="'CREATE'">新建</el-button>
    <el-button @click="() => handleAction('export')" v-permission="'EXPORT'">导出</el-button>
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
