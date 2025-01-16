<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[
        {
          name: '收费项配置',
          type: 'primary',
          click: () => {
            handleCategoryBasic();
          },
          show: hasMenuPermission(categoryBasicRoute.path),
        },
        {
          name: '收费项关联',
          type: 'primary',
          click: () => {
            handleCategoryBatchLink();
          },
          show: hasMenuPermission(categoryBatchLinkRoute.path),
        },
        {
          name: '收费项管理',
          type: 'primary',
          click: () => {
            handleCategoryManage();
          },
          show: hasMenuPermission(categoryManageRoute.path),
        },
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
  import CategoryBasicIndex from '@/views/config/category/basic/index.vue';
  import CategoryBatchLinkIndex from '@/views/config/category/basic-link/batch/index.vue';
  import CategoryManageIndex from '@/views/config/category/basic-link/manage/index.vue';
  import { createStore } from '@/store';
  import { hasMenuPermission } from '@/directives/button.js';

  export default {
    name: 'Operation',
    data() {
      return {
        hasMenuPermission,
        categoryBasicRoute: {
          path: '/config/category/basic',
          meta: {
            typeName: 'config-basic-config',
            objectTypeCode: 'PRODUCT',
          },
        },
        categoryBatchLinkRoute: {
          path: '/config/category/basic-link/batch',
          meta: {
            typeName: 'config-basic-link-batch',
          },
        },
        categoryManageRoute: {
          path: '/config/category/basic-link/manage',
          meta: {
            typeName: 'config-basic-link-manage',
          },
        },
      };
    },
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
      handleCategoryBasic() {
        this.$showDialog(
          CategoryBasicIndex,
          {
            dialogType: 'drawer',
            title: '收费项配置',
            width: '90%',
            minHeight: 788,
          },
          {
            useStore: createStore(this.categoryBasicRoute),
          }
        );
      },
      handleCategoryBatchLink() {
        this.$showDialog(
          CategoryBatchLinkIndex,
          {
            dialogType: 'drawer',
            title: '收费项关联',
            width: '90%',
            minHeight: 679,
            showFooter: false,
            afterClose: () => {
              this.$store.dispatch(`table/getTableData`);
            },
          },
          {
            useStore: createStore(this.categoryBatchLinkRoute),
          }
        );
      },
      handleCategoryManage() {
        this.$showDialog(
          CategoryManageIndex,
          {
            dialogType: 'drawer',
            title: '收费项管理',
            width: '90%',
            minHeight: 682,
            showFooter: false,
            afterClose: () => {
              this.$store.dispatch(`table/getTableData`);
            },
          },
          {
            useStore: createStore(this.categoryManageRoute),
          }
        );
      },
    },
  };
</script>
