<!--
 * @Author: your name
 * @Date: 2021-10-12 10:57:24
 * @LastEditTime: 2021-11-22 14:59:42
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\views\receivable\share-detail\component\Operation.vue
-->
<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[
        {
          name: '新建',
          type: 'primary',
          icon: 'el-icon-plus',
          permission: 'CREATE',
          click: () => {
            handleAction('add');
          },
        },
        { name: '下载模板', click: () => exportTemplate(), permission: 'DOWNLOAD', group: 'download' },
        { name: '导入', permission: 'IMPORT', group: 'upload', click: ({ file }) => handleUpload({ file }) },
        {
          name: '下载项目分配模板',
          click: () => exportTemplate({ typeName: 'config-sporadic-valuation-assign' }),
          permission: 'DOWNLOAD_ASSIGN',
          group: 'download',
        },
        {
          name: '导入项目分配',
          permission: 'IMPORT_ASSIGN',
          group: 'upload',
          click: ({ file }) => handleUpload({ file, typeName: 'config-sporadic-valuation-assign' }),
        },
      ]"
    >
    </elm-buttons>
  </div>
  <!--
<div class="operate-button">
    <el-button type="primary" icon="el-icon-plus" v-permission="'CREATE'" @click="handleAction('add')">新建</el-button>
    <el-button @click="() => exportTemplate()" v-permission="'DOWNLOAD'">下载模板</el-button>
    <el-upload
      action="#"
      style="display: inline-block; margin: 0 10px"
      :http-request="({ file }) => handleUpload({ file })"
      :show-file-list="false"
    >
      <el-button v-permission="'IMPORT'">导入</el-button>
    </el-upload>
    <el-button @click="() => exportTemplate({ typeName: 'config-sporadic-valuation-assign' })" v-permission="'DOWNLOAD_ASSIGN'"
      >下载项目分配模板</el-button
    >
    <el-upload
      action="#"
      style="display: inline-block; margin: 0 10px"
      :http-request="({ file }) => handleUpload({ file, typeName: 'config-sporadic-valuation-assign' })"
      :show-file-list="false"
    >
      <el-button v-permission="'IMPORT_ASSIGN'">导入项目分配</el-button>
    </el-upload>
  </div>
-->
</template>

<script>
  import { mapActions } from 'vuex';

  export default {
    name: 'Operation',
    methods: {
      ...mapActions('upload', ['upload', 'exportFile', 'exportTemplate']),
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('behavior', evName);
      },
      async handleUpload(...rest) {
        await this.upload(...rest);
        this.$store.dispatch(`table/getTableData`);
      },
    },
  };
</script>
