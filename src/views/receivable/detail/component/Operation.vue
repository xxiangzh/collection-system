<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[{ name: '导出', permission: 'EXPORT', click: () => exportFile(), group: 'export' }]"
    >
    </elm-buttons>
  </div>
  <!--
<div class="operate-button">
    <el-button v-permission="'EXPORT'" @click="() => exportFile()">导出</el-button>
     <el-button @click="() => exportTemplate()">初始化模板下载</el-button>
    <el-upload
      action="#"
      style="margin: 0 10px"
      :http-request="({ file }) => handleUpload(file)"
      :show-file-list="false"
    >
      <el-button>初始化数据导入</el-button>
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
      handleUpload(file) {
        this.upload({
          file,
          projectId: useProject().projectId,
        });
      },
    },
  };
</script>
<style lang="scss" scoped>
  // .operate-button {
  //   display: flex;
  // }
</style>
