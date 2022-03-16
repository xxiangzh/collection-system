<template>
  <div class="operate-button">
    <!-- <el-button @click="handleAction('printBatch')">打印缴费通知单</el-button>
    <el-button @click="handleAction('WXPushBatch')">公众号推送</el-button>
    <el-button @click="handleAction('SMSPushBatch')">短信推送</el-button> -->
    <!-- <el-button @click="handleAction('SMSPushBatch')">导出</el-button> -->
    <!-- <el-button @click="handleAction('batchRecoil')" type="primary">批量反冲</el-button>
    <el-button @click="handleAction('batchGenRec')" type="primary">批量生成应收</el-button> -->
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
