<template>
  <div class="operate-button">
    <!-- <elm-buttons
      :groupOptions="{}"
      :buttons="[{ name: '导出', click: () => exportFile(), permission: 'EXPORT', group: 'export' }]"
    >
    </elm-buttons> -->
  </div>
</template>

<script>
  import { mapActions } from 'vuex';

  export default {
    name: 'Operation',
    methods: {
      ...mapActions('upload', ['exportFile']),
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('action', evName);
      },
    },
  };
</script>
