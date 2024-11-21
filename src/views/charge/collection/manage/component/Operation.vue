<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[
        { name: '托收状态处理', type: 'primary', permission: 'CHANGE_STATUS', click: () => handleAction('changeStatus') },
        { name: '导出托收清单', permission: 'EXPORT', click: () => handleAction('export'), group: 'export' },
        { name: '导入线下回盘', permission: 'IMPORT', group: 'upload', click: ({ file }) => handleAction('import', file) },
      ]"
    >
    </elm-buttons>
  </div>
  <!--
<div class="operate-button">
    <el-button v-permission="'EXPORT'" @click="() => handleAction('export')">导出托收清单</el-button>
    <el-upload
      action="#"
      style="margin: 0 10px"
      :http-request="({ file }) => handleAction('import', file)"
      :show-file-list="false"
    >
      <el-button v-permission="'IMPORT'">导入线下回盘</el-button>
    </el-upload>
  </div>
-->
</template>
<script>
  export default {
    name: 'Operation',
    methods: {
      // 处理按钮的事件
      handleAction(evName, file) {
        this.$emit('behavior', evName, file);
      },
    },
  };
</script>
<style lang="scss" scoped>
  .operate-button {
    display: flex;
  }
</style>
