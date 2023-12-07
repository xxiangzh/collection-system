<template>
  <div class="operate-button">
    <el-button type="primary" @click="handleAction('printLetters')" v-permission="'BATCH_PRINT_LETTER'">批量打印函件</el-button>
    <!-- <el-button @click="() => exportFile()">批量下单</el-button>
    <el-button @click="() => exportFile()">批量打印面单</el-button> -->
    <el-button @click="() => handleAction('batchUpload')" v-permission="'BATCH_UPLOAD'">批量上传</el-button>
    <el-button @click="() => exportFile()" v-permission="'EXPORT'">导出</el-button>
    <el-button @click="() => handleAction('exportAddress')" v-permission="'EXPORT_ADDRESS'">收寄件地址</el-button>
    <el-button @click="() => handleAction('createOrder')" v-permission="'CREATE_ORDER'">EMS下单</el-button>
    <el-button @click="() => handleAction('queryWaybill')" v-permission="'QUERY_WAYBILL'">查询面单</el-button>
    <el-button @click="() => handleAction('printWaybill')" v-permission="'BATCH_PRINT_WAYBILL'">批量打印面单</el-button>
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';

  export default {
    methods: {
      ...mapActions('upload', ['exportFile']),
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('action', evName);
      },
    },
  };
</script>
