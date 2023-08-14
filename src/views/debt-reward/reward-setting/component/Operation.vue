<template>
  <div class="operate-button">
    <el-button type="primary" v-permission="'CREATE'" @click="$emit('action', 'create')" icon="el-icon-plus">新建</el-button>
  </div>
</template>

<script>
  export default {
    name: 'Operation',
  };
</script>
