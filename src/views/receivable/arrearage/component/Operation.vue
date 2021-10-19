<template>
  <div class="operate-button">
    <el-button @click="() => exportFile()">打印缴费通知单</el-button>
    <el-button @click="() => exportFile()">公众号推送</el-button>
    <el-button @click="() => exportFile()">短信推送</el-button>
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
        this.$emit('behavior', evName);
      },
    },
  };
</script>
