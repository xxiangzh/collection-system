<!--
 * @Author: your name
 * @Date: 2021-10-12 10:57:24
 * @LastEditTime: 2021-11-04 16:08:15
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\views\receivable\share-detail\component\Operation.vue
-->
<template>
  <div class="operate-button">
    <el-button v-show="completedShare === '0'" @click="handleAction('share')">分摊计算</el-button>
    <el-button @click="handleAction('log')">日志</el-button>
    <el-button @click="handleAction('number')">分摊对象</el-button>
    <el-button @click="handleAction('account')">分摊金额</el-button>
    <!-- <el-button v-show="completedShare === '0'" @click="handleAction('reveive')">生成应收</el-button> -->
    <el-button @click="() => exportFile()">导出</el-button>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';

  export default {
    name: 'Operation',
    props: {
      completedShare: {
        type: [String],
        default: '0',
      },
    },
    methods: {
      ...mapActions('upload', ['exportFile']),
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('behavior', evName);
      },
    },
  };
</script>
