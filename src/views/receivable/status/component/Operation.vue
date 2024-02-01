<template>
  <div class="operate-button">
    <el-button @click="() => handleAction('export')" v-permission="'EXPORT'">导出</el-button>
  </div>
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
