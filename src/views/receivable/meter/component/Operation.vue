<template>
  <div class="operate-button">
    <el-upload
      action="#"
      class="el-button el-button--default el-button--small is-plain"
      :http-request="({ file }) => upload({ file })"
      :show-file-list="false"
    >
      导入
    </el-upload>
    <!-- <el-button @click="() => exportFile()">导出</el-button> -->
    <el-button @click="handleAction('lock')">锁定</el-button>
    <el-button @click="handleAction('receivable')">生成应收 </el-button>
    <el-button @click="() => exportTemplate()">下载模板</el-button>
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';

  export default {
    name: 'Operation',
    methods: {
      ...mapActions('upload', ['upload', 'exportFile', 'exportTemplate']),
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('behavior', evName);
      },
    },
  };
</script>
