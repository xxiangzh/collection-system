<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleEvent" />
      <page-table @action="handleEvent" />
    </div>
    <dialog-create v-if="dialogCreateData.show" v-model="dialogCreateData.show" :dialogData="dialogCreateData" />
  </div>
</template>

<script>
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import DialogCreate from './component/DialogCreate.vue';

  export default {
    name: 'chargeDetail',
    components: {
      SearchForm,
      pageOperation,
      pageTable,
      DialogCreate,
    },
    data() {
      return {
        dialogLogData: {
          show: false,
          data: {},
        },
        dialogCreateData: {
          show: false,
          data: {},
        },
        detailVisible: false,
      };
    },
    methods: {
      /**
       * @create 新建
       * @edit 修改
       */
      async handleEvent(type, value) {
        switch (type) {
          case 'create':
            this.dialogCreateData.show = true;
            break;
          case 'edit':
            this.dialogCreateData = {
              show: true,
              data: value,
            };
            break;
          default:
            break;
        }
      },
    },
  };
</script>
