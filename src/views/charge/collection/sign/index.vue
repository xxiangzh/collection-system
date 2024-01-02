<template>
  <div>
    <search-form ref="search" />
    <div class="table-content">
      <page-operation @behavior="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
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
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      ...mapActions('upload', ['upload', 'exportFile', 'exportTemplate']),
      /**
       * @create 新增
       * @edit 修改
       * @delete 删除
       */
      async handleTable(action, row) {
        const params = this.$refs.search.getFormData();
        switch (action) {
          case 'create':
            const {
              data: [collectionObj],
            } = (await Api.baseApi({ projectId: useProject().projectId }, 'collectionConfigDetail')) || { data: [] };
            this.uData = {
              ...useProject(),
              isEdit: false,
              collectionOrg: collectionObj?.collectionOrg,
              collectionOrgText: collectionObj?.collectionOrgText,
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
              '解绑后，该计费对象所关联的费用将不再通过银行自动托收扣费，请同时通知客户去银行办理托收签约解除协议；要继续吗？';
            this.$confirm(tips, '解绑', {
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
                    this.$message.success('解绑成功');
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
          case 'import':
            await this.upload({
              ...params,
              file: row,
            });
            this.$store.dispatch(`table/getTableData`);
            break;
          case 'exportTemplate':
            this.exportTemplate(params);
            break;
          case 'importBank':
            await this.upload({
              ...params,
              file: row,
              typeName: 'charge-collection-sign-bank',
            });
            this.$store.dispatch(`table/getTableData`);
            break;
          case 'exportTemplateBank':
            this.exportTemplate({
              ...params,
              typeName: 'charge-collection-sign-bank',
            });
            break;
          default:
            break;
        }
      },
    },
  };
</script>
