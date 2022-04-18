<template>
  <div class="operate-button">
    <!-- <el-button @click="handleAction('printBatch')">打印缴费通知单</el-button>
    <el-button @click="handleAction('WXPushBatch')">公众号推送</el-button>
    <el-button @click="handleAction('SMSPushBatch')">短信推送</el-button> -->
    <!-- <el-button @click="handleAction('SMSPushBatch')">导出</el-button> -->
    <el-button @click="handleAction('batchRecoil')" type="primary">批量反冲</el-button>
    <el-button @click="handleAction('batchGenRec')" type="primary">批量生成应收</el-button>
    <el-button @click="() => exportTemplate()">初始化模板下载</el-button>
    <el-upload
      action="#"
      class="el-button el-button--default el-button--small is-plain"
      :http-request="({ file }) => handleUpload(file)"
      :show-file-list="false"
    >
      初始化数据导入
    </el-upload>
  </div>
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
