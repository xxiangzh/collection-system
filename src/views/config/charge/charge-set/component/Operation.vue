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
            handleAction('create');
          },
          icon: 'el-icon-plus',
        },
        { name: '导出', permission: 'EXPORT', click: () => exportFile(), group: 'export' },
      ]"
    >
    </elm-buttons>
  </div>
  <!--
<div class="operate-button">
    <el-button type="primary" v-permission="'CREATE'" @click="handleAction('create')" icon="el-icon-plus">新建</el-button>
    <el-button v-permission="'EXPORT'" @click="() => exportFile()">导出</el-button>
  </div>
-->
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
