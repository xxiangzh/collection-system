<template>
  <div>
    <search-form :data="searchData" ref="searchForm" @handleResult="getStatsCount" />
    <div class="table-content">
      <page-operation :data="searchData" @action="handleEvent" @refreshTable="refreshTable" ref="pageOperation" />
      <page-table @action="handleEvent" ref="table" />
    </div>
    <dialog-alloc v-if="dialogAllocShow" v-model="dialogAllocShow" :update-row="uData" @refreshTable="refreshTable" />
    <dialog-detail v-if="dialogDetailShow" v-model="dialogDetailShow" :update-row="uData" @refreshTable="refreshTable" />
    <dialog-batch-alloc
      v-if="dialogBatchAllocData.show"
      v-model="dialogBatchAllocData.show"
      :dialogData="dialogBatchAllocData"
      @refreshTable="refreshTable"
    />
    <dialog-bxfk-alloc-and-claim
      v-if="dialogBxfkAllocAndClaimShow"
      v-model="dialogBxfkAllocAndClaimShow"
      :update-row="uData"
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
  import DialogAlloc from './component/DialogAlloc.vue';
  import DialogBatchAlloc from './component/DialogBatchAlloc.vue';
  import DialogBxfkAllocAndClaim from './component/DialogBxfkAllocAndClaim.vue';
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
      DialogAlloc,
      DialogBatchAlloc,
      DialogBxfkAllocAndClaim,
    },
    data() {
      const date = new Date();
      const tranTimeEnd = formatTime(date, '{y}-{m}-{d} 23:59:59');
      // 提前31天
      const tranTimeStart = formatTime(new Date(date.getTime() - 30 * 24 * 60 * 60 * 1000), '{y}-{m}-{d} 00:00:00');
      return {
        dialogBatchAllocData: {
          show: false,
          data: [],
        },
        dialogAllocShow: false,
        dialogDetailShow: false,
        dialogBxfkAllocAndClaimShow: false,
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
      ...mapActions('upload', ['exportFile']),
      async handleEvent(type, row) {
        let loading = null;
        const { accountNoMap } = this.$refs.searchForm;
        const { checkedAll, selectArr } = this.$refs.table;
        const { tranTimeStart, tranTimeEnd, accountNoArr } = this.searchData;
        switch (type) {
          case 'checked':
            this.selectedRows = row;
            break;
          case 'alloc':
            this.dialogAllocShow = true;
            this.uData = { ...row, accountNoMap };
            break;
          case 'detail':
            this.dialogDetailShow = true;
            this.uData = { ...row, accountNoMap };
            break;
          case 'handSync':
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
          case 'autoAlloc':
            if (!tranTimeStart || !tranTimeEnd) {
              return this.$message.warning('请选择交易时间');
            }
            loading = this.$loading({
              lock: true,
              text: '正在处理，请稍候',
              background: 'rgba(0, 0, 0, 0.5)',
            });
            try {
              await Api.baseApi({ tranTimeStart, tranTimeEnd }, 'autoAlloc');
              this.refreshTable(true);
              this.$message.success('操作成功');
            } catch (error) {
              console.log(error);
            }
            loading.close();
            break;
          case 'batchDelete':
            if (checkedAll) {
              return this.$message.warning('批量删除不能全选所有分页，请清空所有后重新选择数据');
            }
            if (!selectArr?.length) {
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
                  ids: selectArr.map((item) => item.id),
                },
                text: '是否确定删除选中记录?',
              });
            } catch (error) {
              console.log(error);
            }
            loading.close();
            break;
          case 'exportBatch':
          case 'exportSum':
            this.export(type);
            break;
          case 'batchAlloc':
            if (checkedAll) {
              return this.$message.warning('批量平账不能全选所有分页，请清空所有后重新选择数据');
            }
            if (!selectArr?.length) {
              return this.$message.warning('请选择数据');
            }
            const allocAllItem = selectArr.find((item) => item.allocState === 'ALL');
            if (allocAllItem) {
              return this.$message.warning(
                `【银行交易流水：${allocAllItem.bankTranNo}】已平账，请重新选择未平账或部分平账的流水进行平账！`
              );
            }
            this.dialogBatchAllocData = {
              data: selectArr,
              show: true,
            };
            break;
          case 'bxfkClaim':
          case 'paymentClaim':
            this.dialogBxfkAllocAndClaimShow = true;
            this.uData = { ...row, accountNoMap };
            break;
          default:
            break;
        }
      },
      export(type) {
        const { tranTimeStart, tranTimeEnd } = this.$store.state.common.keywords;
        const { checkedAll, exceptArr, selectArr } = this.$refs.table;
        if (!tranTimeStart || !tranTimeEnd) {
          return this.$message.warning('请选择交易时间');
        }
        if (new Date(tranTimeEnd).getTime() - new Date(tranTimeStart).getTime() > 31 * 24 * 60 * 60 * 1000) {
          return this.$message.warning('交易时间不能超过31天');
        }
        if (!checkedAll && selectArr.length === 0) {
          this.$message.warning('请选择数据');
          return;
        }
        const params = checkedAll
          ? { selectAll: true, excludeFundIdList: exceptArr.map((item) => item.id) }
          : { fundIdList: selectArr.map((item) => item.id) };
        this.exportFile({
          ...this.$store.state.common.keywords,
          ...params,
          typeName: {
            exportBatch: 'fund-serial-alloc-detail-batch',
            exportSum: 'fund-serial-alloc-detail-sum',
          }[type],
        });
      },
      async refreshTable(use) {
        if (use) {
          await useSearch(this.searchData);
        } else {
          await this.getTableData();
          this.$store.dispatch(`statistics/getStatisticData`);
        }
        this.getStatsCount();
        this.$refs.searchForm.noInitParams.allocStateList = this.searchData.allocStateList;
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
