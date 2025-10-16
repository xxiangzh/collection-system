<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[
        {
          name: '导出',
          click: () => {
            exportFile();
          },
          permission: 'EXPORT',
          group: 'export',
        },
        {
          name: '全项目导出',
          click: () => {
            exportFile({ typeName: 'reward-detail-all-project', ...$store.state.common.keywords });
          },
          permission: 'ALL_PROJECT_EXPORT',
          group: 'export',
        },
        {
          name: '手动划拨',
          type: 'primary',
          click: () => {
            $emit('action', 'depositManually');
          },
          permission: 'DEPOSIT_MANUALLY',
        },
        {
          name: '分润明细成本扣款',
          type: 'primary',
          click: () => {
            $emit('action', 'costDeduct');
          },
          permission: 'COST_DEDUCT',
        },
        {
          name: '提现结算',
          type: 'primary',
          click: () => {
            $emit('action', 'settlement');
          },
          permission: 'SETTLEMENT',
        },
        {
          name: '成本扣款下载模板',
          click: () => {
            exportTemplate({
              configParams: { params: { projectId: $store.state.common.keywords.projectId } },
              typeName: 'reward-detail-costDeduct',
            });
          },
          permission: 'DOWNLOAD_COST_DEDUCT',
          group: 'download',
        },
        { name: '导入成本扣款', permission: 'IMPORT_COST_DEDUCT', group: 'upload', click: handleUpload },
        {
          name: '导出待提现数据',
          click: () => {
            exportFile({
              configParams: { params: { projectId: $store.state.common.keywords.projectId } },
              typeName: 'reward-detail-waitEntry',
            });
          },
          permission: 'EXPORT_WAIT_ENTRY',
          group: 'export',
        },
      ]"
    >
    </elm-buttons>
  </div>
  <!--
<div class="operate-button">
    <el-button type="primary" @click="exportFile()" v-permission="'EXPORT'">导出文件</el-button>
    <el-button type="primary" @click="$emit('action', 'depositManually')" v-permission="'DEPOSIT_MANUALLY'">手动划拨</el-button>
    <el-button type="primary" @click="$emit('action', 'costDeduct')" v-permission="'COST_DEDUCT'">分润明细成本扣款</el-button>
    <el-button
      @click="
        exportTemplate({
          configParams: { params: { projectId: $store.state.common.keywords.projectId } },
          typeName: 'reward-detail-costDeduct',
        })
      "
      v-permission="'DOWNLOAD_COST_DEDUCT'"
      >成本扣款下载模板</el-button
    >
    <el-upload action="#" style="margin: 0 10px" :http-request="handleUpload" :show-file-list="false">
      <el-button v-permission="'IMPORT_COST_DEDUCT'">导入成本扣款</el-button>
    </el-upload>
    <el-button
      @click="
        exportFile({
          configParams: { params: { projectId: $store.state.common.keywords.projectId } },
          typeName: 'reward-detail-waitEntry',
        })
      "
      v-permission="'EXPORT_WAIT_ENTRY'"
      >导出待提现数据</el-button
    >
  </div>
-->
</template>

<script>
  import { mapActions } from 'vuex';

  export default {
    name: 'Operation',
    methods: {
      ...mapActions('upload', ['upload', 'exportFile', 'exportTemplate']),
      async handleUpload({ file }) {
        await this.upload({ file, projectId: this.$store.state.common.keywords.projectId, typeName: 'reward-detail-costDeduct' });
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
