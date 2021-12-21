<template>
  <el-dialog
    title="请选择计价方案"
    class="normal-dialog"
    custom-class="reset-style"
    lock-scroll
    append-to-body
    width="1200px"
    :visible.sync="addVisible"
    @close="handleClick('cancel')"
  >
    <div>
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
    </div>
    <elm-table
      v-loading="isLoading"
      border
      ref="tableRef"
      :columns="columns"
      :data="tableData"
      :highlight-current-row="false"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      @pageChange="getTableList"
      @row-click="handleRowClick"
      @selection-change="handleSelectRow"
    />
    <span slot="footer" class="flex-center">
      <el-button type="primary" @click="handleClick('save')">确 定</el-button>
      <el-button @click="handleClick('cancel')">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { QUERY_DATA } from '@/store/Enums';
  import { COLUMNS_SPORADIC_LIST } from '../constant/columns';
  import { getTableData } from '../service/interactors';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => ({}),
      },
    },
    data() {
      return {
        addVisible: true,
        /* ---------------------- search 相关 ---------------------*/
        listTypeInfo: {},
        formData: {
          ref: null,
          data: {
            ruleName: '',
            // productRuleId: 224, // TODO:只有这个id有数据，暂保留
          },
          rules: {},
          btnList: [{ label: '查询', type: 'primary', event: 'search' }],
          fieldList: [
            {
              label: '计价方案',
              value: 'ruleName',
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
        /* ---------------------- table 相关 ---------------------*/
        tableData: [],
        total: 0,
        isLoading: false,
        params: QUERY_DATA,
        columns: COLUMNS_SPORADIC_LIST,
        selectRows: [],
      };
    },
    mounted() {
      this.init();
    },
    methods: {
      async init() {
        this.formData.data = {
          ...this.formData.data,
          projectId: this.updateRow.projectId,
          shareRuleId: this.updateRow.shareRuleId,
        };
        await this.getTableList();
      },
      async getTableList() {
        const params = {
          ...this.params,
          ...this.formData.data,
        };
        this.isLoading = true;
        const { records, total } = await getTableData(params, 'getSporadicValuation');
        this.isLoading = false;
        this.tableData = records;
        this.total = total;
      },
      handleSelectRow(selection) {
        this.selectRows = selection;
      },
      handleRowClick(row) {
        this.$refs.tableRef.toggleRowSelection(row);
      },
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            this.getTableList();
            break;
          case 'save':
            this.$emit('selectRow', this.selectRows);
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
  .normal-dialog {
    .dialog-header {
      display: flex;
      justify-content: space-between;
      height: 30px;
      &-title {
        color: #1b355a;
        font-size: 16px;
        font-weight: 600;
        margin-left: 14px;
      }
      &-account {
        font-size: 12px;
        .dialog-header-num {
          color: #2d73da;
        }
      }
    }
    ::v-deep .el-table__row {
      cursor: pointer;
    }
  }
</style>
