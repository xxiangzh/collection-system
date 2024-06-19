<!--
 * @Author: your name
 * @Date: 2022-01-08 18:12:17
 * @LastEditTime: 2022-01-10 15:16:04
 * @LastEditors: your name
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \elm-secondaryg:\project\PC\collection-system\src\views\config\receivable\template\component\Operation.vue
-->
<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[
        {
          name: '新建',
          type: 'primary',
          icon: 'el-icon-plus',
          permission: 'CREATE',
          click: () => {
            $emit('action', 'create');
          },
        },
        {
          name: 'Logo管理',
          type: 'primary',
          permission: 'LOGO_MANAGE',
          click: () => {
            $emit('action', 'logoManage');
          },
        },
      ]"
    >
    </elm-buttons>
  </div>
  <!--
<div class="operate-button">
    <el-button type="primary" icon="el-icon-plus" v-permission="'CREATE'" @click="$emit('action', 'create')">新建</el-button>
    <el-button type="primary" v-permission="'LOGO_MANAGE'" @click="$emit('action', 'logoManage')">Logo管理</el-button>
  </div>
-->
</template>

<script>
  export default {
    name: 'Operation',
  };
</script>
