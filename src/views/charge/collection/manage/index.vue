<template>
  <div>
    <search-form ref="search" />
    <div class="table-content">
      <page-operation @behavior="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <DialogChangeStatus v-if="dialogChangeData.show" v-model="dialogChangeData.show" :dialogData="dialogChangeData" />
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import pageTable from './component/Table.vue';
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';
  import DialogChangeStatus from './component/DialogChangeStatus.vue';
  import { useProject } from '@/hooks/event/useProject';

  export default {
    components: {
      pageTable,
      SearchForm,
      pageOperation,
      DialogChangeStatus,
    },
    data() {
      return {
        dialogShow: false,
        dialogTipShow: false,
        uData: null,
        dialogChangeData: {
          show: false,
          data: {},
        },
      };
    },
    methods: {
      ...mapActions('upload', ['upload', 'exportFile']),
      /**
       * @create 新增
       * @edit 修改
       * @delete 删除
       */
      async handleTable(action, row) {
        const params = this.$refs.search.getFormData();
        switch (action) {
          case 'offer': // 批量报盘
            this.dialogTipShow = true;
            this.uData = { type: action };
            break;
          case 'counteroffer': // 批量回盘
            this.dialogTipShow = true;
            this.uData = { type: action };
            break;
          case 'export':
            this.exportFile();
            break;
          case 'import':
            await this.upload({
              ...params,
              file: row,
            });
            this.$store.dispatch(`table/getTableData`);
            break;
          case 'changeStatus':
            this.dialogChangeData = {
              show: true,
              data: {
                ...useProject(),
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
