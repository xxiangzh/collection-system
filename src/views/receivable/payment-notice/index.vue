<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-table @action="handleTable" />
    </div>
    <no-edit-table v-if="dialogData.show" v-model="dialogData.show" :dialogData="dialogData"></no-edit-table>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import pageTable from './component/Table.vue';
  import SearchForm from './component/SearchForm.vue';
  import { COLUMNS_DETAIL } from './constant/columns';

  export default {
    components: {
      pageTable,
      SearchForm,
    },
    data() {
      return {
        dialogData: {
          show: false,
        },
        uData: null,
      };
    },
    methods: {
      ...mapActions('isEnable', ['enableData']),
      /**
       * @create 新增
       * @edit 修改
       * @delete 删除
       */
      handleTable(action, row) {
        switch (action) {
          case 'print':
          case 'preview':
            const url = this.$router.resolve({
              name: 'template',
              query: {
                no: row?.paymentNoticeNo,
                type: 'PAYMENT_NOTICE',
              },
            });
            window.open(url.href, '_blank');
            break;
          case 'detail':
            this.dialogData = {
              show: true,
              params: {
                no: row?.paymentNoticeNo,
              },
              columns: COLUMNS_DETAIL,
              showPagination: false,
              typeName: 'receivable-payment-notice',
              width: '1100px',
              title: '收费明细',
            };
            break;
          default:
            break;
        }
      },
    },
  };
</script>
