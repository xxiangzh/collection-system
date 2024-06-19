<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[{ name: '导出', click: () => handleAction('export'), permission: 'EXPORT', group: 'export' }]"
    >
    </elm-buttons>
  </div>
  <!--
<div class="operate-button">
    <el-button @click="() => handleAction('export')" v-permission="'EXPORT'">导出</el-button>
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
