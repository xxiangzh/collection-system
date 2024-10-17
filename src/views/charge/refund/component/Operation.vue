<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[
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
          permission: 'RE_BATCH_AUDIT',
          click: () => {
            $emit('action', 'reExamineBatch');
          },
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
    <el-button v-permission="'RE_BATCH_AUDIT'" @click="$emit('action', 'reExamineBatch')">批量反审</el-button>
  </div>
-->
</template>

<script>
  import { mapActions } from 'vuex';

  export default {
    name: 'Operation',
    methods: {
      ...mapActions('upload', ['exportFile']),
    },
  };
</script>
