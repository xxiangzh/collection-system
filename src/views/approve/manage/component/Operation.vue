<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[
        {
          name: '批量审核',
          click: () => {
            $emit('action', 'examineBatch');
          },
          permission: 'BATCH_AUDIT',
          type: 'primary',
        },
        {
          name: '导出',
          click: () => {
            exportFile();
          },
          permission: 'EXPORT',
          group: 'export',
        },
      ]"
    >
    </elm-buttons>
  </div>
  <!--
<div class="operate-button">
    <el-button type="primary" v-permission="'BATCH_AUDIT'" @click="$emit('action', 'examineBatch')">批量审核</el-button>
    <el-button v-permission="'EXPORT'" @click="() => exportFile()">导出</el-button>
  </div>
-->
</template>

<script>
  import { mapActions } from 'vuex';

  export default {
    name: 'Operation',
    methods: {
      ...mapActions('upload', ['upload', 'exportFile', 'exportTemplate']),
      ...mapActions('table', ['getTableData']),
    },
  };
</script>
<style lang="scss" scoped>
  .operate-button {
    display: flex;
  }
</style>
