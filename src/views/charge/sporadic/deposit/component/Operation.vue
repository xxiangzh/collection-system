<template>
  <div class="operate-button">
    <el-button type="primary" icon="el-icon-plus" v-permission="'CREATE'" @click="handleAction('new')">新建收款</el-button>
    <el-button @click="handleExportTemplate()" v-permission="'DOWNLOAD'">下载模板</el-button>
    <el-upload
      action="#"
      style="display: inline-block; margin: 0 10px"
      :http-request="({ file }) => handleUpload({ file })"
      :show-file-list="false"
    >
      <el-button v-permission="'IMPORT'">导入</el-button>
    </el-upload>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';

  export default {
    name: 'Operation',
    methods: {
      ...mapActions('upload', ['exportFile', 'exportTemplate', 'upload']),
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('action', evName);
      },
      handleExportTemplate() {
        this.exportTemplate({
          isTemp: true,
          projectId: useProject().projectId,
        });
      },
      async handleUpload({ file }) {
        await this.upload({ file, configParams: { timeout: 20 * 60 * 1000 } });
        this.$store.dispatch(`table/getTableData`);
      },
    },
  };
</script>
