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
            handleAction('create');
          },
        },
        {
          name: '分摊方案单价',
          type: 'primary',
          permission: 'PRICE',
          click: () => {
            handleAction('price');
          },
        },
        {
          name: '下载模板',
          click: () => {
            exportTemplate();
          },
          permission: 'DOWNLOAD',
          group: 'download',
        },
        { name: '导出', permission: 'EXPORT', click: () => exportFile(), group: 'export' },
        { name: '导入', permission: 'IMPORT', group: 'upload', click: ({ file }) => handleUpload({ file }) },
      ]"
    >
    </elm-buttons>
  </div>
  <!--
<div class="operate-button">
    <el-button type="primary" icon="el-icon-plus" v-permission="'CREATE'" @click="handleAction('create')">新建</el-button>
    <el-button type="primary" v-permission="'PRICE'" @click="handleAction('price')">分摊方案单价</el-button>
    <el-button v-permission="'EXPORT'" @click="() => exportFile()">导出</el-button>
    <el-button @click="exportTemplate()" v-permission="'DOWNLOAD'">下载模板</el-button>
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

  export default {
    name: 'Operation',
    methods: {
      ...mapActions('upload', ['exportFile', 'exportTemplate', 'upload']),
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('action', evName);
      },
      async handleUpload({ file }) {
        await this.upload({ file });
        this.$store.dispatch(`table/getTableData`);
      },
    },
  };
</script>
