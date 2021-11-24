<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @behavior="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData" :select-list="selectList"></dialog-form>
  </div>
</template>

<script>
  import { mapState, mapActions } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogForm from './component/DialogForm.vue';
  import { details } from './service/interactors';

  export default {
    components: {
      pageTable,
      SearchForm,
      DialogForm,
      pageOperation,
    },
    data() {
      return {
        dialogShow: false,
        dialogLogShow: false,
        uData: null,
        selectList: {
          channelList: [],
          payingChannelList: [],
          fundManageList: [],
          accountBankList: [],
          accountWxList: [],
          accountAlipayList: [],
        },
      };
    },
    computed: {
      ...mapState({
        userData: (state) => state.user.userData,
      }),
    },
    created() {
      this.init();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      /**
       * @create 新增
       * @edit 修改
       * @delete 删除
       */
      async init() {
        this.selectList.channelList = await useDictionary('CHRCHL');
        this.selectList.payingChannelList = await useDictionary('PAYCHL');
        this.selectList.fundManageList = await useDictionary('MNYMTH');
        this.selectList.accountBankList = await this.getSelectData({
          apiName: 'chargeAccountList',
          params: { accountType: 'BANK' },
          keepRest: true,
          alias: { label: 'accountName', value: 'id' },
        });
        this.selectList.accountWxList = await this.getSelectData({
          apiName: 'chargeAccountList',
          params: { accountType: 'WECHAT' },
          keepRest: true,
          alias: { label: 'accountName', value: 'id' },
        });
        this.selectList.accountAlipayList = await this.getSelectData({
          apiName: 'chargeAccountList',
          params: { accountType: 'ALIPAY' },
          keepRest: true,
          alias: { label: 'accountName', value: 'id' },
        });
      },
      async handleTable(action, row) {
        console.log(action, row);
        switch (action) {
          case 'create-tenant':
            this.uData = { type: 'tenant', tenantName: this.userData.tenantName };
            this.dialogShow = true;
            break;
          case 'create-project':
            this.uData = { type: 'project' };
            this.dialogShow = true;
            break;
          case 'edit':
            const data = await details(row.id);
            this.uData = { ...data, isEdit: true };
            this.dialogShow = true;
            break;
          default:
            break;
        }
      },
    },
  };
</script>
