<template>
  <div class="operate-button">
    <el-button @click="$emit('behavior', 'batchRecoil')" v-permission="'RECOIL'" type="primary">批量反冲</el-button>
    <el-button @click="$emit('behavior', 'beforehandRec')" type="primary" v-permission="'BEFORE_REC'">提前生成应收</el-button>
    <el-button @click="$emit('behavior', 'handleRec')" type="primary" v-permission="'HANDLE_REC'">手动生成应收</el-button>
    <el-button @click="$emit('behavior', 'batchPrint')" v-permission="'BATCH_PRINT'">批量打印当月通知单</el-button>
    <el-button @click="$emit('behavior', 'mergePrint')" v-permission="'MERGE_PRINT'">合并打印</el-button>
  </div>
</template>

<script>
  export default {
    name: 'Operation',
  };
</script>

<style lang="scss" scoped>
  .operate-button {
    display: flex;
  }
</style>
