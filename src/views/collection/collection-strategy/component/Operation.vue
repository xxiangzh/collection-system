<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[
        {
          name: '新建',
          type: 'primary',
          icon: 'el-icon-plus',
          click: () => {
            handleAction('create');
          },
          permission: 'CREATE',
        },
        { name: '导出', click: () => exportFile(), permission: 'EXPORT', group: 'export' },
      ]"
    >
    </elm-buttons>
  </div>
  <!--
<div class="operate-button">
    <el-button type="primary" icon="el-icon-plus" @click="handleAction('create')" v-permission="'CREATE'">新建</el-button>
    <el-button @click="() => exportFile()" v-permission="'EXPORT'">导出</el-button>
  </div>
-->
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';

  export default {
    methods: {
      ...mapActions('upload', ['exportFile']),
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('action', evName);
      },
    },
  };
</script>
