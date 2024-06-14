<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[
        {
          name: '新建涉诉客户',
          type: 'primary',
          click: () => {
            $emit('action', 'create');
          },
          permission: 'CREATE',
          icon: 'el-icon-plus',
        },
        {
          name: '下载模板',
          click: () => {
            exportTemplate();
          },
          permission: 'DOWNLOAD',
          group: 'download',
        },
        { name: '批量导入', permission: 'IMPORT', group: 'upload', click: ({ file }) => upload({ file }) },
        {
          name: '批量解除',
          click: () => {
            $emit('action', 'batchDisable');
          },
          permission: 'BATCH_DISABLE',
          disabled: !selectedRows.length,
          position: 'right',
        },
      ]"
    >
    </elm-buttons>
  </div>
  <!--
<div class="operate-button">
    <el-button type="primary" @click="$emit('action', 'create')" v-permission="'CREATE'" icon="el-icon-plus"
      >新建涉诉客户</el-button
    >
    <el-button @click="exportTemplate()" v-permission="'DOWNLOAD'">下载模板</el-button>
    <el-upload action="#" style="margin: 0 10px" :http-request="({ file }) => upload({ file })" :show-file-list="false">
      <el-button v-permission="'IMPORT'">批量导入</el-button>
    </el-upload>
    <el-button @click="$emit('action', 'batchDisable')" v-permission="'BATCH_DISABLE'" :disabled="!selectedRows.length"
      >批量解除</el-button
    >
  </div>
-->
</template>

<script>
  import { mapActions } from 'vuex';

  export default {
    name: 'Operation',
    props: {
      selectedRows: {
        type: Array,
        default: () => [],
      },
    },
    methods: {
      ...mapActions('upload', ['upload', 'exportFile', 'exportTemplate']),
    },
  };
</script>
<style lang="scss" scoped>
  .operate-button {
    display: flex;
  }
</style>
