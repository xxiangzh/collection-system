<template>
  <div>
    <search-template @init="searchInit" @updateFormData="updateFormData"></search-template>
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
    <DialogForm
      v-if="showDialog"
      :show-dialog.sync="showDialog"
      :dialog-row="dialogRow"
      @updateTable="getTableData"
      :isShowDeductionFlag="isShowDeductionFlag"
    />
  </div>
</template>

<script>
  import SearchTemplate from '@/components/SearchTemplate/index.vue';
  import VxeTableTemplate from '@/components/VxeTableTemplate/index.vue';
  import pageOperation from './component/Operation.vue';
  import DialogForm from './component/DialogForm.vue';
  import columnsObj from './constant/columns.jsx';
  import tableApi from '@/api/tables.js';
  import { useProject } from '@/hooks/event/useProject';
  import Api from './service/api';

  export default {
    components: {
      SearchTemplate,
      VxeTableTemplate,
      pageOperation,
      DialogForm,
    },
    data() {
      return {
        tableData: [],
        formData: {
          cityCode: '',
          projectId: '',
        },
        pageData: {
          pageNo: 1,
          pageSize: 100,
        },
        total: 0,
        isLoading: false,
        maxHeight: 0,
        showDialog: false,
        dialogRow: {
          idEdit: false,
        },
      };
    },
    computed: {
      isShowDeductionFlag() {
        const btnArr = this.$store.state.menu?.buttonData?.[this.$router.currentRoute.path]?.button || [];
        return btnArr?.includes('SHOW_DEDUCTION_FLAG');
      },
      tableColumn() {
        return this.isShowDeductionFlag ? columnsObj.COLUMNS : columnsObj.COLUMNS.filter((i) => i.field !== 'deductionFlag');
      },
    },
    mounted() {
      columnsObj.sendThis(this);
    },
    methods: {
      searchInit(projectId) {
        this.formData.projectId = projectId;
        this.getTableData();
      },
      async getTableData(pageNo) {
        this.pageData.pageNo = pageNo ? pageNo : 1;
        const obj = { ...this.formData, ...this.pageData };
        try {
          this.isLoading = true;
          const res = await tableApi.pageList(obj, 'config-penalty');
          this.tableData = res.data.records || [];
          useProject('set', this.formData.projectId);
        } finally {
          this.isLoading = false;
        }
      },
      updateFormData(type, msg) {
        this.formData.cityCode = msg.cityCode;
        this.formData.projectId = msg.projectId;
        type === 'search' && this.getTableData();
        type === 'reset' && this.resetQuery();
      },
      resetQuery() {
        this.pageData.pageNo = 1;
        this.pageData.pageSize = 100;
        this.formData.projectId = Number(sessionStorage.getItem('projectId'));
        this.getTableData();
      },
      pageChange(msg) {
        this.pageData = { ...msg };
        this.getTableData(msg.pageNo);
      },
      async handleTable(action, row) {
        switch (action) {
          case 'create':
            const result1 = await Api.baseApi({ projectId: this.formData.projectId }, 'getByProject');
            if (!result1.data)
              return this.$message({
                message: `请先在应收日期配置中添加配置`,
                type: 'error',
                duration: 5 * 1000,
                showClose: true,
              });
            this.showDialog = true;
            this.dialogRow.startMonthPeriodType = result1.data.period;
            this.dialogRow.isEdit = false;
            break;
          case 'edit':
            const [result2, config] = await Promise.all([
              Api.baseApi({ projectId: this.formData.projectId }, 'getByProject'),
              Api.baseApi({ projectId: this.formData.projectId }, 'getConfigByProjectId'),
            ]);
            this.showDialog = true;
            this.dialogRow = { ...row, ...config };
            this.dialogRow.startMonthPeriodType = result2.data.period;
            this.dialogRow.isEdit = true;
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style></style>
