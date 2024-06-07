<template>
  <div class="operate-button">
    <el-button v-permission="'BATCH_ADJUST'" @click="handleAction('batchAdjust')" type="primary">批量应收调整</el-button>
    <el-button type="primary" v-permission="'HOUSEHOLD_REDUCE'" @click="handleAction('householdAdjust')">按户调整</el-button>
    <el-upload
      action="#"
      style="margin: 0 10px"
      :http-request="({ file }) => handleAction('import', file)"
      :show-file-list="false"
    >
      <el-button v-permission="'IMPORT'">批量上传</el-button>
    </el-upload>
    <el-button v-permission="'DOWNLOAD'" @click="handleAction('download')">下载模板</el-button>
  </div>
</template>

<script lang="jsx">
  export default {
    name: 'Operation',
    methods: {
      // 处理按钮的事件
      handleAction(evName, value) {
        this.$emit('behavior', evName, value);
      },
    },
  };
</script>
<style lang="scss" scoped>
  .operate-button {
    display: flex;
  }
</style>
