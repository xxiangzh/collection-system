<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[
        {
          name: '手动校验',
          type: 'primary',
          permission: 'MANUAL_CHECK',
          click: () => {
            handleAction('check');
          },
        },
        { name: '导出', click: () => handleAction('export'), permission: 'EXPORT', group: 'export' },
      ]"
    >
    </elm-buttons>
  </div>
  <!--
<div class="operate-button">
    <el-button type="primary" v-permission="'MANUAL_CHECK'" @click="handleAction('check')">手动校验</el-button>
    <el-button @click="() => handleAction('export')" v-permission="'EXPORT'">导出</el-button>
  </div>
-->
</template>

<script>
  // import { mapActions } from 'vuex';

  export default {
    name: 'Operation',
    methods: {
      // ...mapActions('upload', ['exportFile']),
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('action', evName);
      },
    },
  };
</script>
