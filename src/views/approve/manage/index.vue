<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleEvent" />
      <page-table @action="handleEvent" @select="selectedRows = $event" />
    </div>
    <DialogDetail
      v-if="dialogDetailData.show"
      v-model="dialogDetailData.show"
      :dialogData="dialogDetailData"
      @action="handleEvent"
    />
    <DialogCheck v-if="dialogCheckData.show" v-model="dialogCheckData.show" :dialogData="dialogCheckData" />
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import DialogDetail from './component/DialogDetail.vue';
  import DialogCheck from './component/DialogCheck.vue';

  export default {
    name: 'chargeDetail',
    components: {
      SearchForm,
      pageOperation,
      pageTable,
      DialogDetail,
      DialogCheck,
    },
    data() {
      return {
        selectedRows: [],
        dialogDetailData: {
          show: false,
          data: {},
        },
        dialogCheckData: {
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
          case 'audit':
            this.dialogCheckData = {
              show: true,
              data: {
                ...value,
              },
              success: () => {
                this.dialogDetailData.show = false;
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
