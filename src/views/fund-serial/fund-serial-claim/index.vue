<template>
  <div>
    <search-form :data="searchData" ref="searchForm" @handleResult="getStatsCount" />
    <div class="table-content">
      <page-operation :data="searchData" @action="handleEvent" @refreshTable="refreshTable" ref="pageOperation" />
      <page-table @action="handleEvent" />
    </div>
    <dialog-payment-claim
      v-if="dialogPaymentClaimShow"
      v-model="dialogPaymentClaimShow"
      :update-row="uData"
      @refreshTable="refreshTable"
    />
    <dialog-bxfk-claim
      v-if="dialogBxfkClaimShow"
      v-model="dialogBxfkClaimShow"
      :update-row="uData"
      @refreshTable="refreshTable"
    />
    <dialog-detail v-if="dialogDetailShow" v-model="dialogDetailShow" :update-row="uData" @refreshTable="refreshTable" />
    <dialog-batch-claim
      v-if="dialogBatchClaimShow"
      v-model="dialogBatchClaimShow"
      :selectedRows="selectedRows"
      @refreshTable="refreshTable"
    />
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import DialogDetail from './component/DialogDetail.vue';
  import DialogPaymentClaim from './component/DialogPaymentClaim.vue';
  import DialogBxfkClaim from './component/DialogBxfkClaim.vue';
  import DialogBatchClaim from './component/DialogBatchClaim.vue';
  import Api from './service/api';
  import { formatTime } from '@/utils/util.js';
  import { useSearch } from '@/hooks/event/useSearch';

  export default {
    name: 'chargeDetail',
    components: {
      SearchForm,
      pageOperation,
      pageTable,
      DialogDetail,
      DialogPaymentClaim,
      DialogBxfkClaim,
      DialogBatchClaim,
    },
    data() {
      const date = new Date();
      const tranTimeEnd = formatTime(date, '{y}-{m}-{d} 23:59:59');
      // 提前30天
      const tranTimeStart = formatTime(new Date(date.getTime() - 29 * 24 * 60 * 60 * 1000), '{y}-{m}-{d} 00:00:00');
      return {
        dialogPaymentClaimShow: false,
        dialogBxfkClaimShow: false,
        dialogDetailShow: false,
        dialogBatchClaimShow: false,
        uData: null,
        searchData: {
          projectIdList: [],
          accountNoArr: [],
          tranTime: [tranTimeStart, tranTimeEnd],
          tranTimeStart,
          tranTimeEnd,
        },
        selectedRows: [],
      };
    },
    methods: {
      ...mapActions('deletes', ['deleteData']),
      ...mapActions('table', ['getTableData']),
      async handleEvent(type, row) {
        let loading = null;
        console.log(type, row);
        const { accountNoMap } = this.$refs.searchForm;
        switch (type) {
          case 'checked':
            this.selectedRows = row;
            break;
          case 'paymentClaim':
            this.dialogPaymentClaimShow = true;
            this.uData = { ...row, accountNoMap };
            break;
          case 'bxfkClaim':
            this.dialogBxfkClaimShow = true;
            this.uData = { ...row, accountNoMap };
            break;
          case 'detail':
            this.dialogDetailShow = true;
            this.uData = { ...row, accountNoMap };
            break;
          case 'batchClaim':
            if (!this.selectedRows?.length) {
              return this.$message.warning('请选择数据');
            }
            this.dialogBatchClaimShow = true;
            break;
          case 'autoClaim':
            const { tranTimeStart, tranTimeEnd } = this.searchData;
            if (!tranTimeStart || !tranTimeEnd) {
              return this.$message.warning('请选择交易时间');
            }
            loading = this.$loading({
              lock: true,
              text: '正在处理中...',
              background: 'rgba(0, 0, 0, 0.5)',
            });
            try {
              await Api.baseApi(
                {
                  projectIdList: this.searchData.projectIdList,
                  tranTimeStart,
                  tranTimeEnd,
                },
                'autoClaim'
              );
              this.refreshTable(true);
              this.$message.success('操作成功');
            } catch (error) {
              console.log(error);
            }
            loading.close();
            break;
          default:
            break;
        }
      },
      async refreshTable(use) {
        if (use) {
          await useSearch(this.searchData);
        } else {
          await this.getTableData();
          this.$store.dispatch(`statistics/getStatisticData`);
        }
        this.getStatsCount();
        this.$refs.searchForm.noInitParams.claimStateList = this.searchData.claimStateList;
      },
      getStatsCount() {
        this.$refs.pageOperation.getStatsCount();
      },
    },
  };
</script>
<style lang="scss">
  body > .vxe-table--tooltip-wrapper {
    z-index: 9999 !important;
  }
</style>
