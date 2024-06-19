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
        { name: '下载模板', click: () => exportTemplate(), permission: 'DOWNLOAD', group: 'download' },
        { name: '批量导入', permission: 'IMPORT', group: 'upload', click: ({ file }) => handleUpload(file) },
        {
          name: '批量删除',
          click: () => {
            handleAction('batchDelete');
          },
          permission: 'DELETE',
          position: 'right',
        },
      ]"
    >
    </elm-buttons>
  </div>
  <!--
<div class="operate-button">
    <el-button type="primary" icon="el-icon-plus" @click="handleAction('create')" v-permission="'CREATE'">新建</el-button>
    <el-button @click="() => exportTemplate()" v-permission="'DOWNLOAD'">模板下载</el-button>
    <el-upload action="#" style="margin: 0 10px" :http-request="({ file }) => handleUpload(file)" :show-file-list="false">
      <el-button v-permission="'IMPORT'">批量导入</el-button>
    </el-upload>
    <el-button @click="handleAction('batchDelete')" v-permission="'DELETE'">批量删除</el-button>
  </div>
-->
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';

  export default {
    methods: {
      ...mapActions('upload', ['upload', 'exportTemplate']),
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('action', evName);
      },
      async handleUpload(file) {
        await this.upload({
          file,
          projectId: useProject().projectId,
        });
        this.$store.dispatch(`table/getTableData`);
      },
    },
  };
</script>

<style lang="scss" scoped>
  .operate-button {
    display: flex;
  }
</style>
