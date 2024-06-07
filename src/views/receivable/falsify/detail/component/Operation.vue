<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[
        {
          name: '批量调整',
          type: 'primary',
          permission: 'BATCH_REDUCE',
          click: () => {
            handleAction('batchReduce');
          },
        },
        {
          name: '按户调整',
          type: 'primary',
          permission: 'HOUSEHOLD_REDUCE',
          click: () => {
            handleAction('householdReduce');
          },
        },
        {
          name: '导出',
          permission: 'EXPORT',
          disabled: !params.isSelected,
          click: () =>
            exportFile({ exportSearchCondition: this.$store.state.common.keywords, isFullExport: true, ...this.params }),
          group: 'export',
        },
      ]"
    >
    </elm-buttons>
  </div>
  <!--
<div class="operate-button">
    <el-button type="primary" v-permission="'BATCH_REDUCE'" @click="handleAction('batchReduce')">批量调整</el-button>
    <el-button type="primary" v-permission="'HOUSEHOLD_REDUCE'" @click="handleAction('householdReduce')">按户调整</el-button>
    <el-button
      v-permission="'EXPORT'"
      :disabled="!params.isSelected"
      @click="() => exportFile({ exportSearchCondition: this.$store.state.common.keywords, isFullExport: true, ...this.params })"
      >导出</el-button
    >
  </div>
-->
</template>

<script>
  import { mapActions } from 'vuex';

  export default {
    name: 'Operation',
    props: {
      params: {
        type: Object,
        default: () => ({}),
      },
    },
    methods: {
      ...mapActions('upload', ['exportFile']),
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('action', evName);
      },
    },
  };
</script>
