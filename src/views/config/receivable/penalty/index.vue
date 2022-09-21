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
      >
        <template #top>
          <vxe-column
            v-for="(config, index) in tableColumn"
            :key="index"
            :type="config.type"
            :field="config.field"
            :title="config.title"
            :width="config.width"
            :formatter="config.formatter"
          >
          </vxe-column>
          <vxe-column title="操作" width="100">
            <template #default="{ row }">
              <el-button v-permission="'UPDATE'" type="text" size="medium" @click="handleTable('edit', row)">修改</el-button>
            </template>
          </vxe-column>
        </template>
      </vxe-table-template>
    </div>
    <DialogForm v-if="showDialog" :show-dialog.sync="showDialog" :dialog-row="dialogRow" @updateTable="getTableData" />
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
        tableColumn: columnsObj.COLUMNS,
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
    mounted() {},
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
            const result2 = await Api.baseApi({ projectId: this.formData.projectId }, 'getByProject');
            this.showDialog = true;
            this.dialogRow = { ...row };
            this.dialogRow.startMonthPeriodType = result2.data.period;
            this.dialogRow.generateMonth = result2.data.generateMonth;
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
