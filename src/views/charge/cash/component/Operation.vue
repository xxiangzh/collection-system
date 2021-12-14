<template>
  <div class="operate-button">
    <el-button type="primary" @click="$emit('action', 'batchExamine')">批量审核</el-button>
  </div>
</template>

<script>
  export default {
    name: 'Operation',
  };
</script>
