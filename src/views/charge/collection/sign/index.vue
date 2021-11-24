<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-table @action="handleTable" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData" :select-list="selectList"></dialog-form>
    <dialog-log v-if="dialogLogShow" v-model="dialogLogShow" :update-row="uData"></dialog-log>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import pageTable from './component/Table.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogLog from './component/DialogLog.vue';

  export default {
    components: {
      pageTable,
      SearchForm,
      DialogForm,
      DialogLog,
    },
    data() {
      return {
        dialogShow: false,
        dialogLogShow: false,
        uData: null,
        selectList: {
          bankList: [],
        },
      };
    },
    created() {
      this.init();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        this.selectList.bankList = await this.getSelectData({ apiName: 'bankList', alias: { label: 'name', value: 'code' } });
      },
      /**
       * @create 新增
       * @edit 修改
       * @delete 删除
       */
      handleTable(action, row) {
        console.log(action, row);
        switch (action) {
          case 'edit':
            this.uData = { ...row, isEdit: true };
            this.dialogShow = true;
            break;
          case 'log':
            this.dialogLogShow = true;
            this.uData = { ...row };
            break;
          default:
            break;
        }
      },
    },
  };
</script>
