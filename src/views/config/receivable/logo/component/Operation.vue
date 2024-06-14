<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[
        {
          name: '新建',
          permission: 'CREATE',
          type: 'primary',
          icon: 'el-icon-plus',
          click: () => {
            $emit('action', 'create');
          },
        },
      ]"
    >
    </elm-buttons>
  </div>
  <!--
<div class="operate-button">
    <el-button v-permission="'CREATE'" type="primary" icon="el-icon-plus" @click="$emit('action', 'create')">新建</el-button>
  </div>
-->
</template>

<script>
  export default {
    name: 'Operation',
  };
</script>
