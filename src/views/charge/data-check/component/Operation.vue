<template>
  <div class="operate-button">
    <el-button type="primary" :disabled="disableCheck" @click="handleCheck('check')">开始校验</el-button>
  </div>
</template>

<script>
  export default {
    name: 'Operation',
    props: {
      disableCheck: {
        type: Boolean,
        default: true,
      },
    },
    methods: {
      // 处理按钮的事件
      handleCheck(evName) {
        this.$emit('action', evName);
      },
    },
  };
</script>
