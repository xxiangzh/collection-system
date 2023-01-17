<template>
  <div class="operate-button">
    <el-button type="primary" v-permission="'BATCH_AUDIT'" @click="$emit('action', 'examineBatch')">批量审核</el-button>
    <el-button v-permission="'RE_BATCH_AUDIT'" @click="$emit('action', 'reExamineBatch')">批量反审</el-button>
  </div>
</template>

<script>
  export default {
    name: 'Operation',
  };
</script>
