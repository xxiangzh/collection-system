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
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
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
          payingChannelList: [],
          fundManageList: [],
        },
      };
    },
    created() {
      this.init();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        this.selectList.payingChannelList = await this.getSelectData({
          apiName: 'orgList',
          alias: { label: 'name', value: 'code' },
        });
        this.selectList.fundManageList = await useDictionary('MNYMTH');
      },
      async handleTable(action, row) {
        switch (action) {
          case 'create':
            this.uData = {};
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
