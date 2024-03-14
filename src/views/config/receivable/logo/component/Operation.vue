<template>
  <div class="operate-button">
    <!--  v-permission="'CREATE'" -->
    <el-button type="primary" icon="el-icon-plus" @click="$emit('action', 'create')">新建</el-button>
  </div>
</template>

<script>
  export default {
    name: 'Operation',
  };
</script>
