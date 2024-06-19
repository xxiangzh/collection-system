<!--
 * @Author: your name
 * @Date: 2021-10-12 10:57:24
 * @LastEditTime: 2021-12-24 11:13:55
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\views\receivable\share-detail\component\Operation.vue
-->
<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[
        {
          name: '批量生成应收',
          click: () => {
            handleAction('batchCreatedReceivable');
          },
          type: 'primary',
          permission: 'BATCH_RECEIVABLE',
        },
        { name: '导出', permission: 'EXPORT', click: handleExport, group: 'export' },
      ]"
    >
    </elm-buttons>
  </div>
  <!--
<div class="operate-button">
    <el-button @click="handleAction('batchCreatedReceivable')" type="primary" v-permission="'BATCH_RECEIVABLE'"
      >批量生成应收</el-button
    >
     <el-button v-show="completedShare === '0'" @click="handleAction('computed')">分摊计算</el-button> 
    <el-button v-permission="'EXPORT'" @click="handleExport">导出</el-button>
  </div>
-->
</template>

<script>
  import { mapActions, mapGetters } from 'vuex';

  export default {
    name: 'Operation',
    props: {
      completedShare: {
        type: [String],
        default: '0',
      },
    },
    computed: {
      ...mapGetters(['tableQuery', 'keywords']),
    },
    methods: {
      ...mapActions('upload', ['exportFile']),
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('behavior', evName);
      },
      handleExport() {
        this.exportFile({ ...this.tableQuery, ...this.keywords });
      },
    },
  };
</script>
