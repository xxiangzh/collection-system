<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation />
      <page-table @action="handleTable" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
    <dialog-record v-if="dialogRecordShow" v-model="dialogRecordShow" :update-row="uData"></dialog-record>
    <dialog-detail v-if="dialogDetailShow" v-model="dialogDetailShow" :update-row="uData"></dialog-detail>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { downloadFile } from '@/utils/util';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogRecord from './component/DialogRecord.vue';
  import DialogDetail from './component/DialogDetail.vue';
  import api from './constant/api';

  export default {
    components: {
      pageTable,
      SearchForm,
      pageOperation,
      DialogForm,
      DialogRecord,
      DialogDetail,
    },
    data() {
      return {
        dialogShow: false,
        dialogRecordShow: false,
        dialogDetailShow: false,
        uData: null,
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      ...mapActions('deletes', ['deleteData']),

      async handleTable(action, row) {
        const {
          projectId,
          projectName,
          chargeObjectId,
          chargeObjectName,
          chargeObjectType,
          customerId,
          customerName,
          customerType,
          customerMobile,
          penalTotalAmount,
          receivableTotalAmount,
        } = row;
        switch (action) {
          case 'collect':
            this.uData = { ...row, isEdit: true };
            this.dialogShow = true;
            break;
          case 'export':
            const res = await api.exportApi(
              {
                projectId,
                chargeObjectId,
                chargeObjectType,
                customerId,
                customerType,
                executeStatus: 'PROCESSED',
              },
              'export'
            );
            if (res?.data?.type === 'application/json') {
              const that = this;
              const reader = new FileReader();
              reader.readAsText(res.data, 'utf-8');
              reader.onload = function () {
                const parseObj = JSON.parse(reader?.result ?? '');
                that.$message.error(parseObj?.message);
              };
              return;
            }
            downloadFile(res);
            this.$message.success('导出成功');
            break;
          case 'record':
            this.uData = { ...row };
            this.dialogRecordShow = true;
            break;
          case 'detail':
            this.uData = { ...row };
            this.dialogDetailShow = true;
            break;
          case 'lawsuit':
            this.deleteData({
              data: {
                projectId,
                projectName,
                chargeObjectId,
                chargeObjectName,
                chargeObjectType,
                customerId,
                customerName,
                customerType,
                customerMobile,
                penalTotalAmount,
                receivableTotalAmount,
              },
              text: '请确认是否诉讼？',
              message: '诉讼成功',
            });
            break;
          case 'print':
            const url = this.$router.resolve({
              name: 'templateIdc',
              query: {
                apiName: 'collectionRecord',
                params: JSON.stringify({
                  projectId,
                  chargeObjectId,
                  chargeObjectType,
                  customerId,
                  customerType,
                  executeStatus: 'PROCESSED',
                  autoPrint: true,
                }),
              },
            });
            window.open(url.href, '_blank', 'noopener,noreferrer');
            break;
          default:
            break;
        }
      },
    },
  };
</script>
