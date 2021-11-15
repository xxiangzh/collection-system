<template>
  <div class="operate-button">
    <el-button type="primary" @click="handleAction('create')">+ 新建</el-button>
    <el-button type="primary" @click="handleAction('meter')">仪表列表</el-button>
    <el-button type="primary" @click="handleAction('object')">分摊对象</el-button>
    <el-button @click="() => exportFile()">导出</el-button>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';

  export default {
    name: 'Operation',
    methods: {
      ...mapActions('upload', ['exportFile']),
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('action', evName);
      },
    },
  };
</script>
