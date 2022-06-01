<template>
  <div>
    <search-form ref="search" />
    <div class="table-content">
      <page-operation @behavior="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData" :select-list="selectList"></dialog-form>
    <dialog-log v-if="dialogLogShow" v-model="dialogLogShow" :update-row="uData"></dialog-log>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import pageTable from './component/Table.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogLog from './component/DialogLog.vue';
  import pageOperation from './component/Operation.vue';
  import Api from './service/api';

  export default {
    components: {
      pageTable,
      SearchForm,
      DialogForm,
      DialogLog,
      pageOperation,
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
      ...mapActions('table', ['getTableData']),
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('upload', ['exportFile']),
      async init() {
        this.selectList.bankList = await this.getSelectData({ apiName: 'bankList', alias: { label: 'name', value: 'code' } });
      },
      /**
       * @create 新增
       * @edit 修改
       * @delete 删除
       */
      async handleTable(action, row) {
        console.log(action, row);
        switch (action) {
          case 'create':
            const projectData = useProject();
            const _data = await Api.baseApi({ projectId: projectData.projectId }, 'collectionConfigDetail');
            const collectionList = _data?.data;
            if (collectionList?.length === 0 || !collectionList.find((i) => i.collectionOrg === 'FINANCE_UNION')) {
              this.$message.warning('该项目未配置金融联');
              return;
            }
            this.uData = {
              ...projectData,
              isEdit: false,
              collectionOrg: 'FINANCE_UNION',
              collectionOrgText: '金融联',
            };
            this.dialogShow = true;
            break;
          case 'edit':
            const { data } = await Api.baseApi({ id: row.id }, 'details');
            this.uData = { ...data, isEdit: true };
            this.dialogShow = true;
            break;
          case 'log':
            this.dialogLogShow = true;
            this.uData = { ...row };
            break;
          case 'cancel':
            const tips =
              '解约后，该计费对象所关联的费用将不再通过银行自动托收扣费，请同时通知客户去银行办理托收签约解除协议；要继续吗？';
            this.$confirm(tips, '解约', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              customClass: 'danger-msg',
              center: true,
              roundButton: true,
              beforeClose: async (act, instance, done) => {
                try {
                  if (act === 'confirm') {
                    instance.confirmButtonLoading = true;
                    const { projectId, chargeObjectId, chargeObjectType, customerId, customerType, customerMobile } = row;
                    await Api.baseApi(
                      {
                        ...row,
                        mobile: customerMobile,
                        chargeObjects: [{ projectId, chargeObjectId, chargeObjectType, customerId, customerType }],
                      },
                      'cancel'
                    );
                    this.getTableData();
                    done();
                    instance.confirmButtonLoading = false;
                  } else {
                    done();
                    instance.confirmButtonLoading = false;
                  }
                } catch (error) {
                  console.log(error);
                  instance.confirmButtonLoading = false;
                }
              },
            });
            break;
          case 'export':
            this.exportFile();
            break;
          default:
            break;
        }
      },
    },
  };
</script>
