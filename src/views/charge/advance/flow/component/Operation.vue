<template>
  <div class="operate-button">
    <!-- <el-button type="primary" @click="$emit('action', 'check')" :disabled="btnDisabled">审核</el-button>
    <el-button @click="$emit('action', 'cancelCheck')" :disabled="btnDisabled">反审</el-button> -->
  </div>
</template>

<script>
  export default {
    name: 'Operation',
    props: ['btnDisabled'],
  };
</script>
