<template>
  <el-dialog
    title="请选择业主/客户"
    class="normal-dialog"
    custom-class="reset-style"
    lock-scroll
    append-to-body
    top="10vh"
    width="680px"
    :visible.sync="customerVisible"
    @close="handleClick('cancel')"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      :btnList="formData.btnList"
      inline
      label-position="left"
      label-width="auto"
      @handleClick="handleClick"
    />
    <elm-table
      v-loading="isLoading"
      max-height="400px"
      ref="tableRef"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      :pager-count="5"
      header-cell-class-name="headSelectCell"
      cell-class-name="selectCell"
      @row-click="(row) => $refs.tableRef.toggleRowSelection(row)"
      @pageChange="getTableList"
      @selection-change="handleSelectRow"
      @select="handleSelectChange"
      @select-all="handleSelectAll"
    />
    <!-- @row-click="handleRowClick" -->
    <span slot="footer" class="flex-center">
      <el-button type="primary" @click="handleClick('save')">确 定</el-button>
      <el-button @click="handleClick('cancel')">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { QUERY_DATA } from '@/store/Enums';
  import { useProject } from '@/hooks/event/useProject';
  import { getTableData } from '../service/interactors';

  export default {
    name: 'DialogCustomer',
    data() {
      return {
        customerVisible: true,
        selectRow: [],
        listTypeInfo: {},
        formData: {
          ref: null,
          data: {
            name: '',
            projectId: useProject().projectId,
            isOnlyHouse: true,
          },
          rules: {},
          btnList: [{ label: '查询', type: 'primary', event: 'search' }],
          fieldList: [
            {
              label: '计费对象',
              value: 'name',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              type: 'button',
              className: 'form-item--btns',
            },
          ],
        },
        tableData: [],
        total: 0,
        isLoading: false,
        params: QUERY_DATA,
        columns: [
          {
            type: 'selection',
            width: 50,
          },
          {
            label: '楼栋单元',
            prop: 'buildingName',
            showOverflowTooltip: true,
          },
          {
            label: '楼层',
            prop: 'floorNo',
            showOverflowTooltip: true,
          },
          {
            label: '房间号',
            prop: 'name',
            showOverflowTooltip: true,
          },
          {
            label: '业主/客户',
            prop: 'customerName',
            showOverflowTooltip: true,
          },
        ],
      };
    },
    mounted() {
      this.getTableList();
    },
    methods: {
      async getTableList() {
        const params = {
          ...this.params,
          ...this.formData.data,
        };
        this.isLoading = true;
        const { records, total } = await getTableData(params, 'getCustomerList', 'core');
        this.isLoading = false;
        this.tableData = records;
        this.total = total;
      },
      handleSelectRow(row) {
        this.selectRow = row;
      },
      handleSelectChange(selection) {
        if (selection.length > 1) {
          const delRow = selection.shift();
          this.$refs.tableRef.toggleRowSelection(delRow, false);
        }
      },
      // handleRowClick(row) {
      //   this.$refs.tableRef.toggleRowSelection(row, true);
      //   this.handleSelectRow(this.selectRow);
      // },
      handleSelectAll(selection) {
        if (selection.length > 1) {
          selection.length = 1;
        }
      },
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            this.getTableList();
            break;
          case 'save':
            console.log(this.selectRow, 'this.selectRow');
            this.$emit('selectRow', this.selectRow[0]);
            this.$emit('input', false);
            break;
          case 'cancel':
            this.formData.ref.resetFields();
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
<style lang="scss" scoped>
  ::v-deep .headSelectCell {
    .cell .el-checkbox .el-checkbox__input {
      display: none;
    }
  }
  ::v-deep .selectCell {
    .cell .el-checkbox .el-checkbox__input .el-checkbox__inner {
      border-radius: 50%;
    }
  }
  .normal-dialog {
    ::v-deep .el-table__row {
      cursor: pointer;
    }
  }
</style>
