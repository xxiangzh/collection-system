<template>
  <div class="operate-button">
    <el-button
      type="primary"
      v-permission="'EXPORT'"
      @click="() => exportFile({ exportSearchCondition: this.$store.state.common.keywords, isFullExport: true, ...this.params })"
      >导出</el-button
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
