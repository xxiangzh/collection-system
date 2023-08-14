<!--
 * @Author: your name
 * @Date: 2021-10-12 10:57:24
 * @LastEditTime: 2021-11-22 14:59:42
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\views\receivable\share-detail\component\Operation.vue
-->
<template>
  <div class="operate-button">
    <el-button type="primary" icon="el-icon-plus" v-permission="'CREATE'" @click="handleAction('add')">新建</el-button>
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
