<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[
        {
          name: '批量应收调整',
          permission: 'BATCH_ADJUST',
          click: () => {
            handleAction('batchAdjust');
          },
          type: 'primary',
        },
        {
          name: '按户调整',
          type: 'primary',
          permission: 'HOUSEHOLD_REDUCE',
          click: () => {
            handleAction('householdAdjust');
          },
        },
        {
          name: '下载模板',
          permission: 'DOWNLOAD',
          click: () => {
            handleAction('download');
          },
          group: 'download',
        },
        { name: '导出', click: () => exportFile(), permission: 'EXPORT', group: 'export' },
        { name: '批量上传', permission: 'IMPORT', click: ({ file }) => handleAction('import', file), group: 'upload' },
      ]"
    >
    </elm-buttons>
  </div>
  <!--
<div class="operate-button">
    <el-button v-permission="'BATCH_ADJUST'" @click="handleAction('batchAdjust')" type="primary">批量应收调整</el-button>
    <el-button type="primary" v-permission="'HOUSEHOLD_REDUCE'" @click="handleAction('householdAdjust')">按户调整</el-button>
    <el-upload
      action="#"
      style="margin: 0 10px"
      :http-request="({ file }) => handleAction('import', file)"
      :show-file-list="false"
    >
      <el-button v-permission="'IMPORT'">批量上传</el-button>
    </el-upload>
    <el-button v-permission="'DOWNLOAD'" @click="handleAction('download')">下载模板</el-button>
  </div>
-->
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';

  export default {
    name: 'Operation',
    methods: {
      ...mapActions('upload', ['exportFile']),
      // 处理按钮的事件
      handleAction(evName, value) {
        this.$emit('behavior', evName, value);
      },
    },
  };
</script>
<style lang="scss" scoped>
  .operate-button {
    display: flex;
  }
</style>
