<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleEvent" />
      <page-table @action="handleEvent" @select="selectedRows = $event" />
    </div>
    <DialogDetail v-if="dialogDetailData.show" v-model="dialogDetailData.show" :dialogData="dialogDetailData" />
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import DialogDetail from './component/DialogDetail.vue';

  export default {
    name: 'chargeDetail',
    components: {
      SearchForm,
      pageOperation,
      pageTable,
      DialogDetail,
    },
    data() {
      return {
        selectedRows: [],
        dialogDetailData: {
          show: false,
          data: {},
        },
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      /**
       * @cancel 作废/取消作废
       * @log 作废日志
       * @manualTransfer 手动划拨
       */
      async handleEvent(type, value) {
        switch (type) {
          case 'detail':
            this.dialogDetailData = {
              show: true,
              data: {
                ...value,
              },
            };
            break;
          default:
            break;
        }
      },
    },
  };
</script>
