<!--
 * @Author: your name
 * @Date: 2021-10-12 10:57:24
 * @LastEditTime: 2021-10-14 11:33:04
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\views\receivable\share-detail\component\Operation.vue
-->
<template>
  <div class="operate-button">
    <el-button @click="handleAction('share')">分摊计算</el-button>
    <el-button @click="handleAction('reveive')">生成应收</el-button>
    <el-button @click="() => exportFile()">导出</el-button>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';

  export default {
    name: 'Operation',
    methods: {
      ...mapActions('upload', ['exportFile']),
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('behavior', evName);
      },
    },
  };
</script>
