<template>
  <el-dialog
    title="请选择计价方案"
    class="normal-dialog"
    custom-class="reset-style"
    lock-scroll
    append-to-body
    top="5vh"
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
      max-height="550"
      @pageChange="getTableList"
      @row-click="handleRowClick"
      @selection-change="handleSelectRow"
    />
    <span slot="footer" class="flex-center">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick>确 定</el-button>
      <el-button @click="handleClick('cancel')">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { QUERY_DATA } from '@/store/Enums';
  import { useProject } from '@/hooks/event/useProject';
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
            projectId: useProject().projectId,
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
      this.getTableList();
    },
    methods: {
      async getTableList() {
        const params = {
          ...this.params,
          ...this.formData.data,
          isTemp: true,
          // isToIoc: false,
        };
        this.isLoading = true;
        const { records, total } = await getTableData(params, 'getSporadicValuation');
        this.isLoading = false;
        this.tableData = records.map((i) => {
          let price = 0;
          switch (i.valuationType) {
            case 'MULTI_UNIT':
              if (i.unitPriceList?.length) {
                price = i.unitPriceList[0]?.price;
              }
              break;
            case 'LADDER':
              const ladderPrice = JSON.parse(i.ladderPrice || '[]');
              if (ladderPrice?.length) {
                price = ladderPrice.map((item) => item.price).join(',');
              }
              break;
            default:
              price = i.price;
              break;
          }
          return {
            ...i,
            price,
          };
        });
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
        color: $--color-text-primary;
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
