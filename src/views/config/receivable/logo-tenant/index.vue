<template>
  <div>
    <div class="table-content">
      <page-operation @action="handleEvent" />
      <page-table @action="handleEvent" />
    </div>
    <dialog-create v-if="dialogCreateData.show" v-model="dialogCreateData.show" :dialogData="dialogCreateData" />
  </div>
</template>

<script>
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import DialogCreate from './component/DialogCreate.vue';

  export default {
    name: 'chargeDetail',
    components: {
      pageOperation,
      pageTable,
      DialogCreate,
    },
    data() {
      return {
        dialogCreateData: {
          show: false,
          data: {},
        },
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
          case 'detail':
            this.dialogCreateData = {
              isDetail: true,
              show: true,
              data: { ...value, id: '1780801412531441666' },
            };
            break;
          case 'allocation':
            this.dialogCreateData = {
              isAllocate: true,
              show: true,
              data: { ...value, id: '1780801412531441666' },
            };
            break;
          default:
            break;
        }
      },
    },
  };
</script>
