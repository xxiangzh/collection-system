<template>
  <div>
    <search-form v-if="showType !== 'dialog'" class="search-form-line" />
    <search-template v-else :initProjectId="true" @updateFormData="updateFormData"></search-template>
    <div class="table-content">
      <page-operation @action="handleEvent" />
      <page-table @action="handleEvent" ref="table" :showType="showType" :rowData="rowData" :typeName="typeName" />
    </div>
    <dialog-create
      v-if="dialogCreateData.show"
      v-model="dialogCreateData.show"
      :dialogData="dialogCreateData"
      @updateTable="updateFormData"
    />
  </div>
</template>

<script>
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import DialogCreate from './component/DialogCreate.vue';
  import SearchForm from './component/SearchForm.vue';

  export default {
    name: 'chargeDetail',
    components: {
      pageOperation,
      pageTable,
      DialogCreate,
      SearchForm,
    },
    props: {
      showType: {
        type: String,
        default: '',
      },
      typeName: {
        type: String,
        default: '',
      },
    },
    data() {
      return {
        dialogCreateData: {
          show: false,
          data: {},
        },
        rowData: {},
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
          default:
            break;
        }
      },
      updateFormData(ev, val = {}) {
        this.rowData = {
          ...this.rowData,
          ...val,
        };
        this.$nextTick(this.$refs.table.pageChange);
      },
    },
  };
</script>
