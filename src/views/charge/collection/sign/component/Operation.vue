<template>
  <div class="operate-button">
    <el-button @click="handleAction('create')" type="primary" icon="el-icon-plus" v-permission="'CREATE'">新建</el-button>
    <el-button @click="() => handleAction('export')" v-permission="'EXPORT'">导出</el-button>
    <el-button @click="handleAction('exportTemplate')" v-permission="'DOWNLOAD'">下载线下签约模板</el-button>
    <el-upload
      action="#"
      style="margin: 0 10px"
      :http-request="({ file }) => handleAction('import', file)"
      :show-file-list="false"
    >
      <el-button v-permission="'IMPORT'">导入线下签约</el-button>
    </el-upload>
    <el-button @click="handleAction('exportTemplateBank')" v-permission="'DOWNLOAD_BANK'">下载托收签约模板</el-button>
    <el-upload
      action="#"
      style="margin: 0 10px"
      :http-request="({ file }) => handleAction('importBank', file)"
      :show-file-list="false"
    >
      <el-button v-permission="'IMPORT_BANK'">导入托收签约</el-button>
    </el-upload>
  </div>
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
