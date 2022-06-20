<template>
  <div class="operate-button">
    <el-button
      type="primary"
      v-permission="'EXPORT'"
      :disabled="!params.isSelected"
      @click="() => exportFile({ exportSearchCondition: this.$store.state.common.keywords, isFullExport: true, ...this.params })"
      >导出</el-button
    >
    <el-button type="primary" :disabled="!params.isSelected" v-permission="'BATCH_REDUCE'" @click="handleAction('batchReduce')"
      >批量减免</el-button
    >
  </div>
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
