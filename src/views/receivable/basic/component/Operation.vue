<template>
  <div class="operate-button">
    <el-button @click="handleAction('batchRecoil')" v-permission="'RECOIL'" type="primary">批量反冲</el-button>
    <el-button @click="handleAction('batchGenRec')" type="primary" v-permission="'BATCH_RECEIVABLE'">批量生成应收</el-button>
    <el-button @click="handleRec" type="primary" v-permission="'HANDLE_REC'">手动生成应收</el-button>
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

    <DialogProgress :show="dialogProgress" :isComplete="isProgressComplete" @after="afterProgressComplete" />
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import { fetch } from '../service/interactors.js';
  import { formatTime } from '@/utils/util';

  import DialogProgress from '@/components/Dialog-progress/index.vue';

  export default {
    name: 'Operation',
    components: {
      DialogProgress,
    },
    props: ['isBeforehandRec'],
    data() {
      return {
        dialogProgress: false,
        isProgressComplete: false,
      };
    },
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
      async handleRec() {
        try {
          this.dialogProgress = true;
          await fetch(
            {
              projectId: useProject().projectId,
              receivableMonth: formatTime(new Date(new Date().getFullYear(), new Date().getMonth(), 1), '{y}-{m}-{d}'),
              whole: true,
            },
            'batchCreate',
            {
              timeout: 180 * 1000,
              retry: 0,
            }
          );
          this.isProgressComplete = true;
        } catch (error) {
          this.dialogProgress = false;
          this.isProgressComplete = false;
        }
      },
      afterProgressComplete() {
        this.dialogProgress = false;
        this.$message.success('生成成功');
        this.$store.dispatch(`table/getTableData`);
        this.isProgressComplete = false;
      },
    },
  };
</script>

<style lang="scss" scoped>
  .operate-button {
    display: flex;
  }
</style>
