<template>
  <div class="operate-button">
    <el-button type="primary" icon="el-icon-plus" v-permission="'CREATE'" @click="handleAction('create')">新建</el-button>
    <el-button type="primary" v-permission="'PRICE'" @click="handleAction('price')">分摊方案单价</el-button>
    <el-button v-permission="'EXPORT'" @click="() => exportFile()">导出</el-button>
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
