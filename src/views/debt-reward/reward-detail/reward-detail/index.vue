<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleEvent" />
      <page-table @action="handleEvent" @select="selectedRows = $event" />
    </div>
    <no-edit-table v-if="dialogLogData.show" v-model="dialogLogData.show" :dialogData="dialogLogData"></no-edit-table>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import NoEditTable from '@/components/NoEditTable/index.vue';
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import { COLUMNS_LOG } from './constant/columns';
  import Api from './service/api';

  export default {
    name: 'chargeDetail',
    components: {
      SearchForm,
      pageOperation,
      pageTable,
      NoEditTable,
    },
    data() {
      return {
        dialogLogData: {
          show: false,
          data: {},
        },
        selectedRows: [],
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      /**
       * @cancel 作废/取消作废
       * @log 作废日志
       * @manualTransfer 手动划拨
       */
      async handleEvent(type, row) {
        switch (type) {
          case 'cancel':
            await Api.baseApi({ id: row.id }, row.isRevoke ? 'revokecancel' : 'revoke');
            this.getTableData();
            break;
          case 'log':
            this.dialogLogData = {
              title: '作废日志',
              show: true,
              columns: COLUMNS_LOG,
              params: {
                id: row.id,
              },
              showPagination: false,
              typeName: 'reward-detail-revoke',
              type,
            };
            break;
          case 'manualTransfer':
            if (!this.selectedRows.length) {
              return this.$message.warning('请选择需要手动划拨的数据！');
            }
            break;
          default:
            break;
        }
      },
    },
  };
</script>
