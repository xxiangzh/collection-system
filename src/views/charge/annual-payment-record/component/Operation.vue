<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[
        {
          name: '活动缴费',
          type: 'primary',
          permission: 'CREATE',
          click: () => {
            handleAction('new');
          },
        },
        {
          name: '导出',
          permission: 'EXPORT',
          click: () => {
            exportFile();
          },
          group: 'export',
        },
      ]"
    >
    </elm-buttons>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';

  export default {
    name: 'Operation',
    props: {},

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
<style scoped></style>
