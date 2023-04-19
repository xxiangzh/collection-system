<template>
  <div class="operate-button">
    <el-button type="primary" v-permission="'BATCH_LINK'" @click="handleAction('batch')">批量关联</el-button>
    <el-button v-permission="'BATCH_UNLINK'" @click="handleAction('batch-cancel')">批量取消关联</el-button>
    <el-button v-permission="'BATCH_MANAGE'" @click="handleAction('batch-manage')">收费项关联管理</el-button>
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
