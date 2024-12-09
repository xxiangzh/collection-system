<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[
        {
          name: '二级商户提现',
          type: 'primary',
          click: () => {
            $emit('action', 'merchantWithdraw');
          },
          permission: 'MERCHANT_WITHDRAW',
        },
        {
          name: refreshLoading ? '状态更新中' : '更新结算状态',
          type: 'primary',
          click: () => {
            handleRefreshSharingStatus();
          },
          permission: 'REFRESH_STATUS',
          loading: refreshLoading,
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
  import Api from '../service/api';

  export default {
    name: 'Operation',
    data() {
      return {
        refreshLoading: false,
      };
    },
    methods: {
      ...mapActions('upload', ['upload', 'exportFile', 'exportTemplate']),
      ...mapActions('table', ['getTableData']),
      async handleRefreshSharingStatus() {
        this.refreshLoading = true;
        try {
          await Api.omsApi({}, 'refreshSharingStatus');
          this.$message.success('更新成功');
          this.getTableData();
        } catch (error) {
          console.log(error);
        }
        this.refreshLoading = false;
      },
    },
  };
</script>
<style lang="scss" scoped>
  .operate-button {
    display: flex;
  }
</style>
