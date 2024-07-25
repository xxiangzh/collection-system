<!--
 * @Author: your name
 * @Date: 2021-12-21 09:11:03
 * @LastEditTime: 2022-01-08 18:23:33
 * @LastEditors: your name
-->
<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[
        {
          name: '在线月租车续费',
          type: 'primary',
          click: () => {
            $emit('action', 'monthCardPay');
          },
          permission: 'MONTH_CARD_PAY',
        },
        {
          name: '添加收款记录',
          type: 'primary',
          click: () => {
            $emit('action', 'addCollectionRecord');
          },
          permission: 'ADD_RECORD',
        },
        {
          name: '批量审核',
          type: 'primary',
          permission: 'BATCH_AUDIT',
          click: () => {
            $emit('action', 'examineBatch');
          },
        },
        {
          name: '批量反审',
          click: () => {
            $emit('action', 'reExamineBatch');
          },
          permission: 'RE_BATCH_AUDIT',
        },
        { name: '导出', click: () => handleAction('export'), permission: 'EXPORT', group: 'export' },
        { name: '总账退款', click: () => $emit('action', 'totalRefund'), permission: 'TOTAL_REFUND' },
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
    <el-button type="primary" @click="$emit('action', 'monthCardPay')">在线月租车续费</el-button>
    <el-button type="primary" @click="$emit('action', 'addCollectionRecord')" v-permission="'ADD_RECORD'">添加收款记录</el-button>
    <el-button type="primary" v-permission="'BATCH_AUDIT'" @click="$emit('action', 'examineBatch')">批量审核</el-button>
    <el-button @click="$emit('action', 'reExamineBatch')" v-permission="'RE_BATCH_AUDIT'">批量反审</el-button>
    <el-button @click="() => handleAction('export')" v-permission="'EXPORT'">导出</el-button>
    <el-button @click="() => $emit('action', 'totalRefund')" v-permission="'TOTAL_REFUND'">总账退款</el-button>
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
      handleAction() {
        this.exportFile();
      },
    },
  };
</script>
