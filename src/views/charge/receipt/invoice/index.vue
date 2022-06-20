<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-table @action="handleEvent" />
    </div>
    <no-edit-table v-if="dialogLogData.show" v-model="dialogLogData.show" :dialogData="dialogLogData"></no-edit-table>
  </div>
</template>

<script>
  import SearchForm from './component/SearchForm.vue';
  import pageTable from './component/Table.vue';
  import NoEditTable from '@/components/NoEditTable/index.vue';
  import { COLUMNS_DETAIL } from './constant/columns';

  export default {
    components: {
      SearchForm,
      pageTable,
      NoEditTable,
    },
    data() {
      return {
        dialogLogData: {
          show: false,
          data: {},
        },
      };
    },
    methods: {
      /**
       * @print 打印
       *
       */
      async handleEvent(type, row) {
        switch (type) {
          case 'serialNo':
            this.dialogLogData = {
              show: true,
              title: '收费项明细',
              params: {
                serialNo: row.serialNo,
              },
              columns: COLUMNS_DETAIL,
              showPagination: false,
              typeName: 'charge-detail',
              type: 'detail',
            };
            break;
          case 'print':
            break;
          default:
            break;
        }
      },
    },
  };
</script>
