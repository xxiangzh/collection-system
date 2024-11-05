<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleEvent" />
      <page-table @action="handleEvent" @select="selectedRows = $event" />
    </div>
    <DialogMerchantWithdraw v-if="dialogMerchantWithdrawShow" v-model="dialogMerchantWithdrawShow" />
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import DialogMerchantWithdraw from '@/views/config/serial-sharing/component/DialogMerchantWithdraw.vue';

  export default {
    name: 'chargeDetail',
    components: {
      SearchForm,
      pageOperation,
      pageTable,
      DialogMerchantWithdraw,
    },
    data() {
      return {
        selectedRows: [],
        dialogMerchantWithdrawShow: false,
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      /**
       * @cancel 作废/取消作废
       * @log 作废日志
       * @manualTransfer 手动划拨
       */
      async handleEvent(type) {
        switch (type) {
          case 'merchantWithdraw':
            this.dialogMerchantWithdrawShow = true;
            break;
          default:
            break;
        }
      },
    },
  };
</script>
