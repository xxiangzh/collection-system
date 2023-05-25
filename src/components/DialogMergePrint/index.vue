<template>
  <div>
    <el-dialog
      @close="handleClick('cancel')"
      :title="dialogTitle"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogVisible"
      width="568px"
    >
      <el-tabs v-model="customerType" type="card">
        <el-tab-pane label="一个业主多套房" name="1"></el-tab-pane>
        <el-tab-pane label="一个客户多套房" name="2"></el-tab-pane>
      </el-tabs>
      <elm-form
        @submit.native.prevent
        :ref-obj.sync="formData.ref"
        :data="formData.data"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfoList"
        :btnList="formData.btnList"
        @handleEvent="handleEvent"
        @handleClick="handleClick"
        inline
        label-width="80px"
      />
      <div
        ><VxeTableTemplate
          ref="table"
          :table-data="tableData"
          :tableColumns="tableColumns"
          :is-loading="tableLoading"
          :pad="15"
          :maxHeight="550"
          :isShowPager="false"
          :row-config="{ useKey: true, keyField: 'id' }"
          :checkbox-config="{ checkMethod: ({ row }) => true, checkField: '_isCheck' }"
          @selectionChange="handleSelectionChange"
      /></div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleClick('confirm')" :loading="btnLoading" v-preventReClick>确认</el-button>
        <el-button @click="handleClick('cancel')">取消</el-button>
      </span>
    </el-dialog>
    <DialogMergePrintPreview
      v-if="previewData.show"
      v-model="previewData.show"
      :dialogData="previewData.data"
    ></DialogMergePrintPreview>
  </div>
</template>

<script>
  import { useProject } from '@/hooks/event/useProject';
  import { COLUMNS_OWBER, COLUMNS_CUSTOMER } from './constant/columns.jsx';
  import { FIELD_LIST_OWNER, FIELD_LIST_CUSTOMER } from './constant/fields.jsx';
  import Api from './service/api';
  import DialogMergePrintPreview from './component/DialogMergePrintPreview.vue';

  export default {
    components: { DialogMergePrintPreview },
    data() {
      return {
        dialogVisible: true,
        dialogTitle: '合并打印',
        btnLoading: false,
        customerType: '1',
        formData: {
          ref: null,
          data: {},
          fieldList: [],
          rules: {},
          btnList: [{ label: '查询', type: 'primary', event: 'search' }],
        },
        listTypeInfoList: {},

        tableData: [],
        tableColumns: [],
        tableLoading: false,
        selectionData: [], // 勾选的数据

        // 通知单预览
        previewData: {
          show: false,
          title: '',
          type: '',
          data: {},
        },
      };
    },
    watch: {
      customerType: {
        handler(val) {
          const isOwner = val === '1';
          this.formData.fieldList = isOwner ? [...FIELD_LIST_OWNER] : [...FIELD_LIST_CUSTOMER];
          this.tableColumns = isOwner ? [...COLUMNS_OWBER] : [...COLUMNS_CUSTOMER];
          this.formData.data = {};
          this.selectionData = [];
          this.tableData = [];
        },
        immediate: true,
      },
    },
    created() {
      setTimeout(() => {
        this.handleClick('search');
      }, 0);
    },
    methods: {
      handleClick(evName) {
        switch (evName) {
          case 'search':
            this.getTableData();
            break;
          case 'confirm':
            if (this.selectionData.length < 2) return this.$message.warning('当前不满足合并打印条件，须至少2个房间以上');
            this.previewData = {
              show: true,
              data: { params: this.selectionData },
            };
            break;
          case 'cancel':
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
      async getTableData() {
        if (!this.formData.data?.customerName) {
          this.tableData = [];
          return;
        }
        const { data } = await Api.coreApi(
          { ...this.formData.data, customerType: this.customerType, projectId: useProject().projectId },
          'listbyname'
        );
        this.tableData = data.map((item) => ({ ...item, _isCheck: false }));
      },
      handleEvent() {},
      handleSelectionChange(rows) {
        this.selectionData = rows;
      },
    },
  };
</script>

<style></style>
