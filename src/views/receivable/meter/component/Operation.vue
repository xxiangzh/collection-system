<template>
  <div class="operate-button">
    <el-button type="primary" @click="handleAction('lock')" v-if="pageType === '0'">锁定</el-button>
    <el-button type="primary" @click="handleAction('unlock')" v-if="pageType === '1'">解锁</el-button>
    <el-upload
      action="#"
      class="el-button el-button--default el-button--small is-plain"
      :http-request="({ file }) => upload({ file })"
      :show-file-list="false"
      v-if="pageType === '0'"
    >
      导入
    </el-upload>
    <el-button @click="() => exportFile()">导出</el-button>
    <el-button @click="() => exportTemplate()" v-if="pageType === '0'">下载模板</el-button>
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';

  export default {
    name: 'Operation',
    props: {
      pageType: {
        type: String,
      },
    },
    methods: {
      ...mapActions('upload', ['upload', 'exportFile', 'exportTemplate']),
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('behavior', evName);
      },
    },
  };
</script>
