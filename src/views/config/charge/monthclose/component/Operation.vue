<template>
  <div class="operate-button">
    <el-button type="primary" icon="el-icon-plus" v-permission="'CREATE'" @click="$emit('action', 'add')">新建模板</el-button>
  </div>
</template>

<script>
  export default {
    name: 'Operation',
  };
</script>
