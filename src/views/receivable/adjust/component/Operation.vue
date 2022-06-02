<template>
  <div class="operate-button">
    <el-button v-permission="'BATCH_ADJUST'" @click="handleAction('batch-edit')" type="primary">批量应收调整</el-button>
  </div>
</template>

<script lang="jsx">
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
