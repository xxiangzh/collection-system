<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[
        {
          name: '批量审核',
          type: 'primary',
          click: () => {
            $emit('action', 'merchantWithdraw');
          },
          permission: 'MERCHANT_WITHDRAW',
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
