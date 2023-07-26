<template>
  <div class="operate-button">
    <el-button type="primary" icon="el-icon-plus" v-permission="'CREATE'" @click="handleAction('create')">新建收费类别</el-button>
    <!-- <el-button @click="() => exportTemplate()">下载模板</el-button> -->
    <!-- <el-upload
      action="#"
      style="margin: 0 10px"
      :http-request="({ file }) => upload({ file })"
      :show-file-list="false"
    >
      <el-button>导入</el-button>
    </el-upload>
    <el-button @click="() => exportFile()">导出</el-button> -->
  </div>
</template>

<script>
  import { mapActions } from 'vuex';

  export default {
    name: 'Operation',
    methods: {
      ...mapActions('upload', ['upload', 'exportFile', 'exportTemplate']),
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('action', evName);
      },
    },
  };
</script>
<style lang="scss" scoped>
  // .operate-button {
  //   display: flex;
  // }
</style>
