<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[
        {
          name: '新建',
          type: 'primary',
          permission: 'CREATE',
          click: () => {
            $emit('action', 'create');
          },
          icon: 'el-icon-plus',
        },
      ]"
    >
    </elm-buttons>
  </div>
  <!--
<div class="operate-button">
    <el-button type="primary" v-permission="'CREATE'" @click="$emit('action', 'create')" icon="el-icon-plus">新建</el-button>
  </div>
-->
</template>

<script>
  export default {
    name: 'Operation',
  };
</script>
