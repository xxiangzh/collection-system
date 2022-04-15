<template>
  <div class="operate-button">
    <!-- <el-button type="primary" @click="handleAction('check')">手动校验</el-button> -->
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
