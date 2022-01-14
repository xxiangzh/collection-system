<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-table @action="handleTable" />
    </div>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import pageTable from './component/Table.vue';
  import SearchForm from './component/SearchForm.vue';

  export default {
    components: {
      pageTable,
      SearchForm,
    },
    data() {
      return {
        dialogShow: false,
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
                no: row.no,
                // type: action,
              },
            });
            window.open(url.href, '_blank');
            break;
          default:
            break;
        }
      },
    },
  };
</script>
