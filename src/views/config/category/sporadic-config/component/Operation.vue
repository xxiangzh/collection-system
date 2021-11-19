<template>
  <div class="operate-button">
    <el-button type="primary" @click="handleAction('create-category')">新建收费类别</el-button>
    <el-button type="primary" @click="handleAction('edit-product')">修改零星收费项</el-button>
    <el-button type="primary" @click="handleAction('create-product')">新建收费项</el-button>
    <!-- <el-button @click="() => exportTemplate()">下载模板</el-button>
    <el-upload
      action="#"
      class="el-button el-button--default el-button--small is-plain"
      :http-request="({ file }) => upload({ file })"
      :show-file-list="false"
    >
      导入
    </el-upload>
    <el-button @click="() => exportFile()">导出</el-button> -->
  </div>
</template>

<script>
  // import { mapActions } from 'vuex';

  export default {
    name: 'Operation',
    methods: {
      // ...mapActions('upload', ['upload', 'exportFile', 'exportTemplate']),
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('action', evName);
      },
    },
  };
</script>
