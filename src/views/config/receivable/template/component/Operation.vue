<template>
  <div class="operate-button">
    <el-button type="primary" @click="$emit('action', 'create')">+ 新建</el-button>
    <el-button type="primary" @click="$emit('action', 'allot')">分配</el-button>
  </div>
</template>

<script>
  export default {
    name: 'Operation',
  };
</script>
