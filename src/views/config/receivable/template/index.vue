<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleEvent" />
      <page-table @action="handleEvent" />
    </div>
    <dialog-create v-if="dialogCreateData.show" v-model="dialogCreateData.show" :dialogData="dialogCreateData" />
    <dialog-allot v-if="dialogAllotData.show" v-model="dialogAllotData.show" :id="dialogAllotData.id"></dialog-allot>
  </div>
</template>

<script>
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import DialogCreate from './component/DialogCreate.vue';
  import DialogAllot from './component/DialogAllot.vue';

  export default {
    name: 'chargeDetail',
    components: {
      SearchForm,
      pageOperation,
      pageTable,
      DialogCreate,
      DialogAllot,
    },
    data() {
      return {
        dialogCreateData: {
          show: false,
          data: {},
        },
        dialogAllotData: {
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
            this.dialogCreateData = {
              isEdit: false,
              show: true,
              data: {},
            };
            break;
          case 'edit':
            this.dialogCreateData = {
              isEdit: true,
              show: true,
              data: value,
            };
            break;
          case 'allot':
            this.dialogAllotData = {
              show: true,
              id: value?.id,
            };
            break;
          default:
            break;
        }
      },
    },
  };
</script>
