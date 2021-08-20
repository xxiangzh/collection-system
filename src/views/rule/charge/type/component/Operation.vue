<template>
  <div>
    <el-button type="primary" icon="el-icon-plus" @click="handleAction('create')">新建收费类别</el-button>
    <el-upload
      action="#"
      class="el-button el-button--default el-button--small is-plain"
      :http-request="({ file }) => upload(file)"
      :show-file-list="false"
    >
      下载模板
    </el-upload>
    <el-button type="default" plain @click="() => exportFile()">导入</el-button>
    <el-button type="default" plain @click="() => exportFile()">导出</el-button>
    <!-- <el-button type="default" plain @click="() => exportTemplate()">导出模版</el-button> -->
    <el-button type="default" plain @click="() => exportTemplate()">引入收费类别</el-button>
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';

  export default {
    methods: {
      ...mapActions('upload', ['upload', 'exportFile', 'exportTemplate']),
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('action', evName);
      },
    },
  };
</script>
