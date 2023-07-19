<template>
  <div class="operate-button">
    <el-button @click="$emit('action', 'enable')" v-permission="'ENABLE'" type="primary">启用月结</el-button>
    <el-button @click="$emit('action', 'disable')" v-permission="'DISABLE'">禁用月结</el-button>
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
