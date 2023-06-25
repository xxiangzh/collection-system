<template>
  <div class="operate-button">
    <el-button @click="$emit('behavior', 'batchRecoil')" v-permission="'RECOIL'" type="primary">批量反冲</el-button>
    <el-button @click="$emit('behavior', 'beforehandRec')" type="primary" v-permission="'BEFORE_REC'">提前生成应收</el-button>
    <el-button @click="handleRec" type="primary" v-permission="'HANDLE_REC'">手动生成应收</el-button>
    <el-button @click="$emit('behavior', 'batchPrint')" v-permission="'BATCH_PRINT'">批量打印当月通知单</el-button>
    <el-button @click="$emit('behavior', 'mergePrint')" v-permission="'MERGE_PRINT'">合并打印</el-button>

    <DialogProgress :show="dialogProgress" :isComplete="isProgressComplete" @after="afterProgressComplete" />
  </div>
</template>

<script>
  import { useProject } from '@/hooks/event/useProject';
  import { fetch } from '../service/interactors.js';

  import DialogProgress from '@/components/Dialog-progress/index.vue';

  export default {
    name: 'Operation',
    components: {
      DialogProgress,
    },
    data() {
      return {
        dialogProgress: false,
        isProgressComplete: false,
      };
    },
    methods: {
      async handleRec() {
        try {
          this.dialogProgress = true;
          await fetch(
            {
              projectId: useProject().projectId,
            },
            'batchCreateMulti',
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
