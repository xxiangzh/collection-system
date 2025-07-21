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
    <dialog-detail v-if="dialogDetailShow" v-model="dialogDetailShow" :update-row="uData" @refreshTable="refreshTable" />
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import DialogDetail from './component/DialogDetail.vue';
  import DialogPaymentClaim from './component/DialogPaymentClaim.vue';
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
    },
    data() {
      const date = new Date();
      const tranTimeEnd = formatTime(date, '{y}-{m}-{d} 23:59:59');
      // 提前30天
      const tranTimeStart = formatTime(new Date(date.getTime() - 29 * 24 * 60 * 60 * 1000), '{y}-{m}-{d} 00:00:00');
      return {
        dialogPaymentClaimShow: false,
        dialogDetailShow: false,
        uData: null,
        searchData: {
          projectId: '',
          accountNoArr: [],
          tranTime: [tranTimeStart, tranTimeEnd],
          tranTimeStart,
          tranTimeEnd,
        },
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
          case 'detail':
            this.dialogDetailShow = true;
            this.uData = { ...row, accountNoMap };
            break;
          case 'handSync':
            const { tranTimeStart, tranTimeEnd, accountNoArr } = this.searchData;
            if (!tranTimeStart || !tranTimeEnd) {
              return this.$message.warning('请选择交易时间');
            }
            if (new Date(tranTimeEnd).getTime() - new Date(tranTimeStart).getTime() > 10 * 24 * 60 * 60 * 1000) {
              return this.$message.warning('交易时间不能超过10天');
            }
            if (!accountNoArr.length) {
              return this.$message.warning('请选择本方开户行账户');
            }
            loading = this.$loading({
              lock: true,
              text: '同步中...',
              background: 'rgba(0, 0, 0, 0.5)',
            });
            try {
              await Api.baseApi(
                {
                  accountNoList: this.searchData.accountNoList,
                  startDate: formatTime(tranTimeStart, '{y}{m}{d}'),
                  endDate: formatTime(tranTimeEnd, '{y}{m}{d}'),
                },
                'handSync'
              );
              this.refreshTable(true);
              this.$message.success('操作成功');
            } catch (error) {
              console.log(error);
            }
            loading.close();
            break;
          case 'batchDelete':
            if (!this.selectedRows?.length) {
              return this.$message.warning('请选择数据');
            }
            loading = this.$loading({
              lock: true,
              text: '批量删除中...',
              background: 'rgba(0, 0, 0, 0.5)',
            });
            try {
              this.deleteData({
                data: {
                  ids: this.selectedRows.map((item) => item.id),
                },
                text: '是否确定删除选中记录?',
              });
            } catch (error) {
              console.log(error);
            }
            loading.close();
            break;
          case 'autoClaim':
            loading = this.$loading({
              lock: true,
              text: '正在处理中...',
              background: 'rgba(0, 0, 0, 0.5)',
            });
            try {
              await Api.baseApi(
                {
                  projectId: this.searchData.projectId,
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
