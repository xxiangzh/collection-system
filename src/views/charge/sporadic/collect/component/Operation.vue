<!--
 * @Author: your name
 * @Date: 2021-11-09 10:35:37
 * @LastEditTime: 2021-11-10 09:11:47
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \collection-system\src\views\charge\sporadic\collect\component\Operation.vue
-->
<template>
  <div class="operate-button">
    <el-button type="primary" @click="handleAction('new')">+ 新增</el-button>
    <el-button type="primary" @click="handleAction('refund')">退款</el-button>
    <el-button type="primary" @click="handleAction('adjust')">调账</el-button>
    <el-button type="primary" @click="handleAction('red')">红冲</el-button>
  </div>
</template>

<script>
  export default {
    name: 'Operation',
    methods: {
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('action', evName);
      },
    },
  };
</script>
