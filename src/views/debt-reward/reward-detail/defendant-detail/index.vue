<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleEvent" :selectedRows="selectedRows" />
      <page-table @action="handleEvent" @select="selectedRows = $event" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow"></dialog-form>
    <no-edit-table v-if="dialogLogData.show" v-model="dialogLogData.show" :dialogData="dialogLogData"></no-edit-table>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import DialogForm from './component/DialogForm.vue';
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
      DialogForm,
      NoEditTable,
    },
    data() {
      return {
        dialogLogData: {
          show: false,
          data: {},
        },
        dialogShow: false,
        selectedRows: [],
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      /**
       * @create 新建
       * @enable 添加
       * @disable 解除
       * @batchDisable 批量解除
       * @log 日志
       */
      async handleEvent(type, row) {
        switch (type) {
          case 'create':
            this.dialogShow = true;
            break;
          case 'enable':
            await Api.baseApi({ id: row.id }, 'active');
            this.getTableData();
            break;
          case 'disable':
            await Api.baseApi([row.id], 'inactive');
            this.getTableData();
            break;
          case 'batchDisable':
            this.$confirm('是否确认批量解除？', '确认', {
              customClass: 'danger-msg',
              center: true,
            }).then(async () => {
              await Api.baseApi(
                this.selectedRows.map(({ id }) => id),
                'inactive'
              );
              this.getTableData();
            });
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
              typeName: 'defendant-detail',
              type,
            };
            break;
          default:
            break;
        }
      },
    },
  };
</script>
