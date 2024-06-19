<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[
        {
          name: '批量打印',
          type: 'primary',
          permission: 'BATCH_PRINT',
          click: () => {
            handleAction('batchPrint');
          },
        },
      ]"
    >
    </elm-buttons>
  </div>
  <!--
<div class="operate-button">
    <el-button type="primary" v-permission="'BATCH_PRINT'" @click="handleAction('batchPrint')">批量打印</el-button>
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

    data() {
      return {};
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
<style scoped>
  .print-ul {
    display: none;
    width: 100%;
    list-style: none;
    border: 1px solid #e8e8e8;
  }
</style>
