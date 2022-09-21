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
          <vxe-column title="操作" width="160">
            <template #default="{ row }">
              <el-button
                v-permission="'UPDATE'"
                :disabled="row.isUsed"
                type="text"
                size="medium"
                @click="handleTable('edit', row)"
                >修改</el-button
              >
              <el-button
                v-permission="'ENABLE'"
                :disabled="row.isUsed"
                type="text"
                size="medium"
                @click="handleTable('seal', row)"
                >{{ row.isEnabled ? '封存' : '解除封存' }}</el-button
              >
              <el-button
                v-permission="'DELETE'"
                :disabled="row.isUsed"
                type="text"
                size="medium"
                @click="handleTable('delete', row)"
                >删除</el-button
              >
            </template>
          </vxe-column>
        </template>
      </vxe-table-template>
    </div>
    <dialog-form
      v-if="showDialog"
      :show-dialog.sync="showDialog"
      :dialog-row="dialogRow"
      @updateTable="getTableData"
    ></dialog-form>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import SearchTemplate from '@/components/SearchTemplate/index.vue';
  import VxeTableTemplate from '@/components/VxeTableTemplate/index.vue';
  import pageOperation from './component/Operation.vue';
  import DialogForm from './component/DialogForm.vue';
  import columnsObj from './constant/columns.jsx';
  import tableApi from '@/api/tables.js';
  import { baseApi } from './service/api.js';
  import { useProject } from '@/hooks/event/useProject';

  export default {
    components: {
      SearchTemplate,
      VxeTableTemplate,
      pageOperation,
      DialogForm,
    },
    data() {
      return {
        formData: {
          projectId: '',
        },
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
    mounted() {},
    methods: {
      ...mapActions('deletes', ['deleteData']),
      searchInit(projectId) {
        this.formData.projectId = projectId;
        this.getTableData();
      },
      async getTableData(pageNo) {
        this.pageData.pageNo = pageNo ? pageNo : 1;
        const obj = { ...this.formData, ...this.pageData };
        try {
          this.isLoading = true;
          const res = await tableApi.pageList(obj, 'payment-methods');
          this.tableData = res.data.records || [];
          useProject('set', this.formData.projectId);
        } finally {
          this.isLoading = false;
        }
      },
      updateFormData(type, msg) {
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
            this.showDialog = true;
            this.dialogRow.isEdit = false;
            break;
          case 'seal':
            const apiName = row.isEnabled ? 'setBanned' : 'removeBanned';
            const { id, isEnabled } = { ...row };
            baseApi({ id, isEnabled: !isEnabled }, apiName).then(() => {
              this.$message.success('设置成功');
              this.getTableData();
            });
            break;
          case 'edit':
            this.showDialog = true;
            this.dialogRow = { ...row };
            this.dialogRow.isEdit = true;
            break;
          case 'delete':
            await this.deleteData({ id: row.id, text: '您确定是否删除该条收款方式?', refresh: false });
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
