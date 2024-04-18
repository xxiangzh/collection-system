<template>
  <div class="operate-button">
    <el-button v-permission="'CREATE'" type="primary" icon="el-icon-plus" @click="$emit('action', 'create')">新建</el-button>
  </div>
</template>

<script>
  export default {
    name: 'Operation',
  };
</script>
