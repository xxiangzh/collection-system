<template>
  <div class="operate-button">
    <el-button type="primary" v-permission="'CREATE'" @click="handleAction('new')">+ 新增收款</el-button>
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
