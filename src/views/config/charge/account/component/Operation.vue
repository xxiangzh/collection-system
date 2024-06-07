<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[
        {
          name: '新建',
          type: 'primary',
          click: () => {
            handleAction('create');
          },
          icon: 'el-icon-plus',
        },
      ]"
    >
    </elm-buttons>
  </div>
  <!--
<div class="operate-button">
    <el-button type="primary" @click="handleAction('create')" icon="el-icon-plus">新建</el-button>
  </div>
-->
</template>

<script>
  export default {
    name: 'Operation',
    methods: {
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('behavior', evName);
      },
    },
  };
</script>
