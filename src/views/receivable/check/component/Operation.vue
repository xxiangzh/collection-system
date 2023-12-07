<template>
  <div class="operate-button">
    <el-button type="primary" v-permission="'MANUAL_CHECK'" @click="handleAction('check')">手动校验</el-button>
    <el-button @click="() => handleAction('export')" v-permission="'EXPORT'">导出</el-button>
  </div>
</template>

<script>
  // import { mapActions } from 'vuex';

  export default {
    name: 'Operation',
    methods: {
      // ...mapActions('upload', ['exportFile']),
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('action', evName);
      },
    },
  };
</script>
