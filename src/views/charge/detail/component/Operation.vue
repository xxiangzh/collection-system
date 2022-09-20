<!--
 * @Author: your name
 * @Date: 2021-12-21 09:11:03
 * @LastEditTime: 2022-01-08 18:23:33
 * @LastEditors: your name
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \elm-secondaryg:\project\PC\collection-system\src\views\charge\detail\component\Operation.vue
-->
<template>
  <div class="operate-button">
    <el-button type="primary" v-permission="'BATCH_AUDIT'" @click="$emit('action', 'examineBatch')">批量审核</el-button>
    <el-button @click="$emit('action', 'reExamineBatch')">批量反审</el-button>
    <el-button v-permission="'EXPORT'" @click="$emit('action', 'downLoad')">导出</el-button>
  </div>
</template>

<script>
  export default {
    name: 'Operation',
  };
</script>
