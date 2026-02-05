<template>
  <div>
    <search-form :data="searchData" ref="searchForm" @handleResult="getStatsCount" />
    <div class="table-content">
      <page-operation :data="searchData" @action="handleEvent" @refreshTable="refreshTable" ref="pageOperation" />
      <page-table ref="table" />
    </div>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import Api from './service/api';
  import { formatTime } from '@/utils/util.js';
  import { useSearch } from '@/hooks/event/useSearch';

  export default {
    name: 'chargeDetail',
    components: {
      SearchForm,
      pageOperation,
      pageTable,
    },
    data() {
      const date = new Date();
      const tranTimeEnd = formatTime(date, '{y}-{m}-{d} 23:59:59');
      // 提前31天
      const tranTimeStart = formatTime(new Date(date.getTime() - 30 * 24 * 60 * 60 * 1000), '{y}-{m}-{d} 00:00:00');
      return {
        searchData: {
          projectId: '',
          accountNoArr: [],
          tranTime: [tranTimeStart, tranTimeEnd],
          tranTimeStart,
          tranTimeEnd,
          checkDescription: '校验余额不平',
        },
      };
    },
    methods: {
      ...mapActions('deletes', ['deleteData']),
      ...mapActions('table', ['getTableData']),
      ...mapActions('upload', ['exportFile']),
      async handleEvent(type) {
        let loading = null;
        const { tranTimeStart, tranTimeEnd, accountNoList } = this.searchData;
        switch (type) {
          case 'update':
            if (!tranTimeStart || !tranTimeEnd) {
              return this.$message.warning('请选择交易时间');
            }
            loading = this.$loading({
              lock: true,
              text: '更新中...',
              background: 'rgba(0, 0, 0, 0.5)',
            });
            try {
              await Api.baseApi(
                {
                  tranTimeStart,
                  tranTimeEnd,
                  accountNoList,
                },
                'update'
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
        }
        this.getStatsCount();
        this.$refs.searchForm.noInitParams.checkResult = this.searchData.checkResult;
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
