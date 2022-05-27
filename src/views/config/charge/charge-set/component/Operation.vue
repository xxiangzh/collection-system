<template>
  <div class="operate-button">
    <el-button type="primary" v-permission="'CREATE'" @click="handleAction('create')" icon="el-icon-plus">新建</el-button>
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
