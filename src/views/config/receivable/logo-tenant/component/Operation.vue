<template>
  <div class="operate-button">
    <el-button type="primary" icon="el-icon-plus" @click="$emit('action', 'create')" v-permission="'CREATE'">新建</el-button>
  </div>
</template>

<script>
  export default {
    name: 'Operation',
  };
</script>
