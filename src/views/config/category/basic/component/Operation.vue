<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[
        {
          name: '新建收费类别',
          type: 'primary',
          icon: 'el-icon-plus',
          permission: 'CREATE',
          click: () => {
            handleAction('create');
          },
        },
        {
          name: '收费类别管理',
          type: 'primary',
          permission: 'MANAGE',
          click: () => {
            handleAction('manage');
          },
        },
        {
          name: '导出当前项目',
          permission: 'EXPORT',
          group: 'export',
          click: () =>
            exportFile({ typeName: 'config-basic-product', configParams: { params: { projectId: useProject().projectId } } }),
        },
        {
          name: '导出所有项目',
          permission: 'EXPORT_ALL',
          group: 'export',
          click: () => exportFile({ typeName: 'config-basic-product' }),
        },
        {
          name: '下载收费类别模板',
          click: () => exportTemplate({ typeName: 'config-basic-category' }),
          permission: 'DOWNLOAD_CATEGORY',
          group: 'download',
        },
        {
          name: '导入收费类别',
          permission: 'IMPORT_CATEGORY',
          group: 'upload',
          click: ({ file }) => handleUpload({ file, typeName: 'config-basic-category' }),
        },
        {
          name: '下载收费项模板',
          click: () => exportTemplate({ typeName: 'config-basic-product' }),
          permission: 'DOWNLOAD_PRODUCT',
          group: 'download',
        },
        {
          name: '导入收费项',
          permission: 'IMPORT_PRODUCT',
          group: 'upload',
          click: ({ file }) => handleUpload({ file, typeName: 'config-basic-product' }),
        },
      ]"
    >
    </elm-buttons>
  </div>
  <!--
<div class="operate-button">
    <el-button type="primary" icon="el-icon-plus" v-permission="'CREATE'" @click="handleAction('create')">新建收费类别</el-button>
    <el-button @click="() => exportTemplate({ typeName: 'config-basic-category' })" v-permission="'DOWNLOAD_CATEGORY'"
      >下载收费类别模板</el-button
    >
    <el-upload
      action="#"
      style="display: inline-block; margin: 0 10px"
      :http-request="({ file }) => handleUpload({ file, typeName: 'config-basic-category' })"
      :show-file-list="false"
    >
      <el-button v-permission="'IMPORT_CATEGORY'">导入收费类别</el-button>
    </el-upload>
    <el-button @click="() => exportTemplate({ typeName: 'config-basic-product' })" v-permission="'DOWNLOAD_PRODUCT'"
      >下载收费项模板</el-button
    >
    <el-upload
      action="#"
      style="display: inline-block; margin: 0 10px"
      :http-request="({ file }) => handleUpload({ file, typeName: 'config-basic-product' })"
      :show-file-list="false"
    >
      <el-button v-permission="'IMPORT_PRODUCT'">导入收费项</el-button>
    </el-upload>
     <el-button @click="() => exportFile()">导出</el-button> 
  </div>
-->
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';

  export default {
    name: 'Operation',
    data() {
      return { useProject };
    },
    methods: {
      ...mapActions('upload', ['upload', 'exportFile', 'exportTemplate']),
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('action', evName);
      },
      async handleUpload(...rest) {
        await this.upload(...rest);
        this.$store.dispatch(`table/getTableData`);
        this.handleAction('updateFeesCategoriesList');
      },
    },
  };
</script>
<style lang="scss" scoped>
  // .operate-button {
  //   display: flex;
  // }
</style>
