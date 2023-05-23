<template>
  <div class="operate-button">
    <!-- 
    <el-button @click="handleAction('WXPushBatch')">公众号推送</el-button>
    <el-button @click="handleAction('SMSPushBatch')">短信推送</el-button> -->
    <!-- <el-button @click="handleAction('SMSPushBatch')">导出</el-button> -->
    <el-button @click="handleAction('batchRecoil')" v-permission="'RECOIL'" type="primary">批量反冲</el-button>
    <el-button @click="handleAction('batchGenRec')" type="primary" v-permission="'BATCH_RECEIVABLE'">批量生成应收</el-button>
    <el-button @click="handleAction('beforehandRec')" type="primary" v-permission="'BEFORE_REC'">
      <!-- :disabled="!isBeforehandRec" -->
      提前生成应收
    </el-button>
    <el-button @click="() => exportTemplate()" v-permission="'DOWNLOAD'">初始化模板下载</el-button>
    <el-upload action="#" style="margin: 0 10px" :http-request="({ file }) => handleUpload(file)" :show-file-list="false">
      <el-button v-permission="'IMPORT'">初始化数据导入</el-button>
    </el-upload>
    <el-button @click="handleAction('batchPrint')" v-permission="'BATCH_PRINT'">批量打印当月通知单</el-button>
    <el-button @click="handleAction('mergePrint')" v-permission="'MERGE_PRINT'">合并打印</el-button>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';

  export default {
    name: 'Operation',
    props: ['isBeforehandRec'],
    methods: {
      ...mapActions('upload', ['upload', 'exportFile', 'exportTemplate']),
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('behavior', evName);
      },
      async handleUpload(file) {
        await this.upload({
          file,
          projectId: useProject().projectId,
        });
        this.$store.dispatch(`table/getTableData`);
      },
    },
  };
</script>

<style lang="scss" scoped>
  .operate-button {
    display: flex;
  }
</style>
