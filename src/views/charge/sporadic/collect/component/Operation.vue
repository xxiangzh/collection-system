<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[
        {
          name: '新建收款',
          type: 'primary',
          icon: 'el-icon-plus',
          permission: 'CREATE',
          click: () => {
            handleAction('new');
          },
        },
        {
          name: '总账退款',
          click: () => {
            handleAction('totalRefund');
          },
          permission: 'TOTAL_REFUND',
        },
        {
          name: '导出',
          click: () => {
            exportFile();
          },
          permission: 'EXPORT',
          group: 'export',
        },
        {
          name: '导出交易对账',
          click: () => {
            $emit('action', 'reconciliationExport');
          },
          permission: 'RECONCILIATION_EXPORT',
          group: 'export',
        },
      ]"
    >
    </elm-buttons>
  </div>
  <!--
<div class="operate-button">
    <el-button type="primary" icon="el-icon-plus" v-permission="'CREATE'" @click="handleAction('new')">新建收款</el-button>
    <el-button @click="handleAction('totalRefund')" v-permission="'TOTAL_REFUND'">总账退款</el-button>
    <el-button @click="$emit('action', 'reconciliationExport')" v-permission="'RECONCILIATION_EXPORT'">导出交易对账</el-button>
  </div>
-->
</template>

<script>
  import { mapActions } from 'vuex';

  export default {
    name: 'Operation',
    methods: {
      ...mapActions('upload', ['exportFile']),
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('action', evName);
      },
    },
  };
</script>
