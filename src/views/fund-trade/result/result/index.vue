<template>
  <div>
    <search-form ref="searchRef" />
    <div class="table-content">
      <page-operation @action="handleTable" />
      <page-table @action="handleTable" />
    </div>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import ResultDetail from './component/ResultDetail.vue';

  export default {
    components: {
      pageTable,
      SearchForm,
      pageOperation,
    },
    data() {
      return {};
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      /**
       * @preview 查看
       * @detail 明细
       */
      async handleTable(action, row, store) {
        switch (action) {
          case 'preview':
          case 'detail':
            const isEdit = action === 'detail';
            this.$showDialog(
              { render: (h) => h(ResultDetail, { props: { updateRow: row, isEdit } }) },
              {
                dialogType: 'drawer',
                title: isEdit ? '差错明细' : '查看详情',
                width: '90%',
                minHeight: 788,
                showCancelBtn: false,
              },
              {
                useStore: store,
              }
            );
            break;
          default:
            break;
        }
      },
    },
  };
</script>
<style lang="scss">
  .loose-box {
    line-height: 20px;
    display: flex;
    flex-direction: column;
    gap: 5px;
    span {
      color: #f55021;
      font-weight: bold;
    }
  }
  .compact-box {
    line-height: 18px;
  }
</style>
