<template>
  <el-dialog
    @close="$emit('input', false)"
    title="消息提示"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="600px"
  >
    <el-tabs v-model="activeTab" class="tabs-line mb-15">
      <el-tab-pane label="审核消息" name="approve"></el-tab-pane>
      <el-tab-pane label="预警消息" name="check"></el-tab-pane>
    </el-tabs>
    <approve-list v-if="activeTab === 'approve'" v-model="dialogVisible"></approve-list>
    <check-list
      v-if="activeTab === 'check'"
      v-model="dialogVisible"
      :getErrorList="getErrorList"
      @count="$emit('count', $event)"
    ></check-list>
    <span slot="footer" class="dialog-footer">
      <el-button @click="$emit('input', false)">关闭</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import approveList from './approveList.vue';
  import checkList from './checkList.vue';

  export default {
    components: {
      approveList,
      checkList,
    },
    name: 'DialogCheck',
    props: ['getErrorList'],
    data() {
      return {
        dialogVisible: true,
        activeTab: 'approve',
      };
    },
  };
</script>
<style lang="scss" scoped>
  .normal-dialog {
    ::v-deep .el-dialog__body {
      padding: 20px;
      max-height: calc(100vh - 120px - 100px);
      overflow-y: auto;
    }
  }
</style>
