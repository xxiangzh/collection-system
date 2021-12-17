<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleEvent" />
      <page-table @action="handleEvent" />
    </div>
    <no-edit-table v-if="dialogLogData.show" v-model="dialogLogData.show" :dialogData="dialogLogData"></no-edit-table>
    <dialog-form @action="handleEvent" :dialogData="dialogFormData" />
    <dialog-detail v-if="detailVisible" v-model="detailVisible"></dialog-detail>
  </div>
</template>

<script>
  import NoEditTable from '@/components/NoEditTable/index.vue';
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogDetail from './component/DialogDetail.vue';
  import { COLUMNS_DETAIL } from './constant/columns';
  import { handleRed } from './service/interactors';

  export default {
    components: {
      SearchForm,
      pageOperation,
      pageTable,
      DialogForm,
      DialogDetail,
      NoEditTable,
    },
    data() {
      return {
        dialogFormData: {
          show: false,
          title: '',
          data: {},
        },
        dialogLogData: {
          show: false,
          data: {},
        },
        detailVisible: false,
      };
    },
    methods: {
      /**
       * @red 红冲
       * @log 日志
       * @detail 详情
       */
      async handleEvent(type, row) {
        switch (type) {
          case 'log':
            this.dialogLogData = {
              show: true,
              params: {
                id: row.id,
              },
              showPagination: false,
              typeName: 'charge-logs',
            };
            break;
          case 'detail':
            this.dialogLogData = {
              show: true,
              title: '收费项明细',
              params: {
                data: row.no,
              },
              columns: COLUMNS_DETAIL,
              showPagination: false,
              typeName: 'charge-detail',
            };
            break;
          case 'red':
            this.$confirm('确定将该数据红冲处理？', '红冲确认', {
              customClass: 'danger-msg',
              center: true,
            }).then(async () => {
              await handleRed({
                serialNo: row.no,
              });
            });
            break;
          // case 'examine':
          //   this.dialogFormData = {
          //     ...this.dialogFormData,
          //     show: true,
          //     title: '审核',
          //     data: {},
          //   };
          //   break;
          // case 'batchExamine':
          //   this.dialogFormData = {
          //     show: true,
          //     title: '批量审核',
          //     data: {},
          //   };
          //   break;
          default:
            break;
        }
      },
    },
  };
</script>
