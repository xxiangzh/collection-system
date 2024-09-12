<template>
  <div>
    <!-- <search-template @init="searchInit" @updateFormData="updateFormData"></search-template> -->
    <div class="table-content">
      <page-operation @behavior="handleTable('create')" />
      <vxe-table-template
        :table-data="tableData"
        :page-data="pageData"
        :total="total"
        :is-loading="isLoading"
        :pad="15"
        @pageChange="pageChange"
        :tableColumns="tableColumn"
      />
    </div>
    <dialog-form v-if="showDialog" v-model="showDialog" :dialog-row="dialogRow" @updateTable="getTableData"></dialog-form>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import VxeTableTemplate from '@/components/VxeTableTemplate/index.vue';
  import pageOperation from './component/Operation.vue';
  import DialogForm from './component/DialogForm.vue';
  import columnsObj from './constant/columns.jsx';
  import tableApi from '@/api/tables.js';
  import { baseApi } from './service/api.js';

  export default {
    components: {
      VxeTableTemplate,
      pageOperation,
      DialogForm,
    },
    data() {
      return {
        formData: {},
        pageData: {
          pageNo: 1,
          pageSize: 100,
        },
        total: 0,
        tableColumn: columnsObj.COLUMNS,
        tableData: [],
        isLoading: false,
        maxHeight: 0,
        showDialog: false,
        dialogRow: {
          idEdit: false,
        },
      };
    },
    created() {
      this.resetQuery();
    },
    mounted() {
      columnsObj.sendThis(this);
    },
    methods: {
      ...mapActions('deletes', ['deleteData']),
      async getTableData(pageNo) {
        this.pageData.pageNo = pageNo ? pageNo : 1;
        const obj = { ...this.formData, ...this.pageData };
        try {
          this.isLoading = true;
          const res = await tableApi.pageList(obj, 'config-charge-schedule');
          this.tableData = res?.data?.records || [];
        } finally {
          this.isLoading = false;
        }
      },
      // updateFormData(type, msg) {
      //   this.formData.projectId = msg.projectId;
      //   type === 'search' && this.getTableData();
      //   type === 'reset' && this.resetQuery();
      // },
      resetQuery() {
        this.pageData.pageNo = 1;
        this.pageData.pageSize = 100;
        this.getTableData();
      },
      pageChange(msg) {
        this.pageData = { ...msg };
        this.getTableData(msg.pageNo);
      },
      async handleTable(action, row) {
        switch (action) {
          case 'detail':
            this.showDialog = true;
            this.dialogRow = { ...row };
            this.dialogRow.isEdit = false;
            this.dialogRow.isDetail = true;
            break;
          case 'create':
            this.showDialog = true;
            this.dialogRow.isEdit = false;
            this.dialogRow.isDetail = false;
            break;
          case 'seal':
            const { id, isEnabled } = { ...row };
            baseApi({ id, isEnabled: !isEnabled }, 'setEnabled').then(() => {
              this.$message.success('设置成功');
              this.getTableData();
            });
            break;
          case 'edit':
            this.showDialog = true;
            this.dialogRow = { ...row };
            this.dialogRow.isEdit = true;
            this.dialogRow.isDetail = false;
            break;
          case 'delete':
            await this.deleteData({ id: row.id, refresh: false });
            this.getTableData();
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style></style>
