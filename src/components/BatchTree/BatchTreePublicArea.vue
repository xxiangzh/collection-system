<template>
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
      @pageChange="getTableList"
      @selection-change="handleSelectChange"
    />
  </div>
</template>

<script>
  import { QUERY_DATA } from '@/store/Enums';
  import Api from './service/api';

  export default {
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        selectRows: [],
        listTypeInfo: {},
        columns: [
          {
            type: 'selection',
            width: 50,
          },
          {
            label: '公区名称',
            prop: 'publicAreaName',
            showOverflowTooltip: true,
          },
          {
            label: '类型',
            prop: 'publicAreaType',
            showOverflowTooltip: true,
          },
          {
            label: '位置',
            prop: 'location',
            showOverflowTooltip: true,
          },
          {
            label: '客户',
            prop: 'customerName',
            showOverflowTooltip: true,
          },
        ],
        formData: {
          ref: null,
          data: {
            name: '',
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
          projectId: this.updateRow.projectId,
        };
        this.isLoading = true;
        const { data = { records: [], total: 0 } } = await Api.coreApi(params, 'getPublicAreaList');
        const { records, total } = data;
        this.isLoading = false;
        this.tableData = records;
        this.total = total;
      },
      handleSelectChange(rows) {
        const selectRows = rows.map((item) => ({
          ...item,
          chargeObjectId: item.sourceId,
          chargeObjectType: 'PUBLICAREA',
        }));
        this.selectRows = selectRows;
        this.$emit('checkChange', selectRows);
      },
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            this.getTableList();
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  ::v-deep .el-form-item--small.el-form-item {
    margin-bottom: 18px;
  }
  ::v-deep .el-input__inner {
    border-color: #ddd !important;
    &:hover {
      border-color: #aaa !important;
    }
    &:focus {
      border-color: $--color-primary !important;
    }
  }
</style>
