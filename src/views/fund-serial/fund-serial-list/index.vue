<template>
  <div>
    <search-form :data="searchData" ref="searchForm" />
    <div class="table-content">
      <page-operation :data="searchData" @action="handleEvent" @refreshTable="refreshTable" />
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
      const tranTimeStart = formatTime(new Date(date.getTime() - 30 * 24 * 60 * 60 * 1000), '{y}-{m}-{d} 00:00:00');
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
        console.log(type, row);
        switch (type) {
          case 'checked':
            this.selectedRows = row;
            break;
          case 'paymentClaim':
            this.dialogPaymentClaimShow = true;
            this.uData = row;
            break;
          case 'detail':
            this.dialogDetailShow = true;
            this.uData = row;
            break;
          case 'handSync':
            const { tranTimeStart, tranTimeEnd } = this.searchData;
            await Api.baseApi(
              {
                ...this.searchData,
                startDate: formatTime(tranTimeStart, '{y}-{m}-{d}'),
                endDate: formatTime(tranTimeEnd, '{y}-{m}-{d}'),
              },
              'handSync'
            );
            this.refreshTable();
            this.$message.success('操作成功');
            break;
          case 'batchDelete':
            if (!this.selectedRows?.length) {
              return this.$message.warning('请选择数据');
            }
            const loading = this.$loading({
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
          default:
            break;
        }
      },
      refreshTable() {
        this.getTableData();
        this.$store.dispatch(`statistics/getStatisticData`);
      },
    },
  };
</script>
<style lang="scss" scoped></style>
