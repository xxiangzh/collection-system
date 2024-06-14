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
          name: '手动划拨',
          type: 'primary',
          click: () => {
            $emit('action', 'depositManually');
          },
          permission: 'DEPOSIT_MANUALLY',
        },
      ]"
    >
    </elm-buttons>
  </div>
  <!--
<div class="operate-button">
    <el-button type="primary" @click="exportFile()" v-permission="'EXPORT'">导出文件</el-button>
    <el-button type="primary" @click="$emit('action', 'depositManually')" v-permission="'DEPOSIT_MANUALLY'">手动划拨</el-button>
     <el-button @click="exportTemplate()" v-permission="'DOWNLOAD_PM'">下载负责人模板</el-button>
    <el-upload
      action="#"
      style="margin: 0 10px"
      :http-request="({ file }) => upload({ file, typeName: 'reward-detail-pm' })"
      :show-file-list="false"
    >
    <el-upload action="#" style="margin: 0 10px" :http-request="handleUpload" :show-file-list="false">
      <el-button v-permission="'IMPORT_COST_DEDUCT'">导入成本扣款</el-button>
    </el-upload>
    <el-button @click="exportFile({ typeName: 'reward-detail-pm' })" v-permission="'EXPORT_PM'">导出负责人</el-button> 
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
