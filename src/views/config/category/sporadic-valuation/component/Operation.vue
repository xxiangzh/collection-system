<!--
 * @Author: your name
 * @Date: 2021-10-12 10:57:24
 * @LastEditTime: 2021-11-15 13:47:12
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\views\receivable\share-detail\component\Operation.vue
-->
<template>
  <div class="operate-button">
    <el-button type="primary" @click="handleAction('add')">+ 新建</el-button>
    <el-button @click="handleAction('reveive')">批量启用</el-button>
    <el-button @click="() => exportFile()">批量禁用</el-button>
    <el-button @click="handleAction('allot')">分配项目</el-button>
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
