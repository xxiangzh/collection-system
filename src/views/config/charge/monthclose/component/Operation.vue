<template>
  <el-button type="primary" icon="el-icon-plus" v-permission="'CREATE'" @click="$emit('action', 'add')">新建模板</el-button>
</template>

<script>
  export default {
    name: 'Operation',
  };
</script>
