<template>
  <div class="operate-button">
    <el-button type="primary" @click="$emit('action', 'examine')">审核</el-button>
    <el-button @click="$emit('action', 'reexamine')">反审</el-button>
  </div>
</template>

<script>
  export default {
    name: 'Operation',
  };
</script>
