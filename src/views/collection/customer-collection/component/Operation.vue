<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[
        { name: '下载模板', click: () => downloadTemp(), permission: 'DOWNLOAD', group: 'download' },
        { name: '导出短信', click: () => exportFile(), permission: 'EXPORT_MESSAGE', group: 'export' },
        {
          name: '导入',
          type: 'default',
          plain: '',
          permission: 'IMPORT',
          group: 'upload',
          click: ({ file }) => handleUpload(file),
        },
      ]"
    >
    </elm-buttons>
  </div>
  <!--
<div class="operate-button">
    <el-upload style="display: inline-block" action="#" :http-request="({ file }) => handleUpload(file)" :show-file-list="false">
      <el-button type="default" plain v-permission="'IMPORT'">导入</el-button>
    </el-upload>
    <el-button @click="() => downloadTemp()" style="margin-left: 10px" v-permission="'DOWNLOAD'">下载模板</el-button>
    <el-button @click="() => exportFile()" v-permission="'EXPORT_MESSAGE'">导出短信</el-button>
  </div>
-->
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';

  export default {
    methods: {
      ...mapActions('upload', ['exportTemplate', 'upload', 'exportFile']),

      handleUpload(file) {
        this.upload({
          file,
          projectId: sessionStorage.getItem('projectId'),
          configParams: {
            timeout: 5 * 60 * 1000,
            retry: 0,
          },
        });
      },
      downloadTemp() {
        this.exportTemplate({
          projectId: sessionStorage.getItem('projectId'),
        });
      },
    },
  };
</script>
