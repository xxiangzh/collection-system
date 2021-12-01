<template>
  <div>
    <div class="table-content">
      <page-operation @behavior="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData" :select-list="selectList"></dialog-form>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import DialogForm from './component/DialogForm.vue';

  export default {
    components: {
      pageTable,
      DialogForm,
      pageOperation,
    },
    data() {
      return {
        dialogShow: false,
        dialogLogShow: false,
        uData: null,
        selectList: {
          accountTypeList: [],
          bankList: [],
          paySubChannelList: [],
          payingChannelList: [],
        },
      };
    },
    created() {
      this.init();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        this.selectList.accountTypeList = await useDictionary('ACCTTP');
        this.selectList.bankList = await this.getSelectData({ apiName: 'bankList', alias: { label: 'name', value: 'code' } });
        this.selectList.paySubChannelList = await useDictionary('PAYSCH');
        this.selectList.payingChannelList = await await useDictionary('PAYCHL');
      },
      /**
       * @create 新增
       * @edit 修改
       * @delete 删除
       */
      handleTable(action, row) {
        console.log(action, row);
        switch (action) {
          case 'create':
            this.uData = null;
            this.dialogShow = true;
            break;
          case 'create-project':
            this.uData = null;
            this.dialogShow = true;
            break;
          case 'edit':
            this.uData = { ...row, isEdit: true };
            this.dialogShow = true;
            break;
          default:
            break;
        }
      },
    },
  };
</script>
