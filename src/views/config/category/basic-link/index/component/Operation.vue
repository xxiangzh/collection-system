<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[
        {
          name: '下载模板',
          click: () => {
            handleExportTemplate();
          },
          permission: 'DOWNLOAD',
          group: 'download',
        },
        {
          name: '导出客户收费项关联',
          permission: 'EXPORT',
          click: () => {
            handleAction('export');
          },
          group: 'export',
        },
        { name: '导入', permission: 'IMPORT', group: 'upload', click: ({ file }) => handleUpload({ file }) },
      ]"
    >
    </elm-buttons>
  </div>
  <!--
<div class="operate-button">
    <el-button v-permission="'EXPORT'" @click="handleAction('export')">导出客户收费项关联</el-button>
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
-->
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';

  export default {
    name: 'Operation',
    methods: {
      ...mapActions('upload', ['upload', 'exportFile', 'exportTemplate']),
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('behavior', evName);
      },
      handleExportTemplate() {
        this.exportTemplate({
          id: useProject().projectId,
        });
      },
      async handleUpload(payload) {
        await this.upload({
          ...payload,
          projectId: useProject().projectId,
        });
        this.$store.dispatch(`table/getTableData`);
      },
    },
  };
</script>
