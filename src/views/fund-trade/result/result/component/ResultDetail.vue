<template>
  <div>
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      :btnList="formData.btnList"
      label-width="auto"
      inline
      @handleClick="handleClick"
      @handleEvent="handleEvent"
    />
    <div class="title-container pb-15">
      <div class="title">对账汇总</div>
      <el-button v-permission="'EXPORT'" @click="exportFile(searchParams)">导出</el-button>
    </div>
    <elm-vxe-table
      border
      :columns="columnsSummary"
      :data="tableDataSummary"
      :highlight-current-row="false"
      :max-height="500"
      :row-config="{ height: 96 }"
    />
    <div class="title-container pb-20">
      <div class="title">对账详情</div>
    </div>
    <elm-vxe-table
      border
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      :max-height="500"
      :row-config="{ height: 62 }"
      @pageChange="getTableData"
      v-loading="loading"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { COLUMNS } from '../constant/columns';
  import { SEARCH_FIELD_LIST_RESULT_DETAIL } from '../constant/searchFields.js';
  import mixin from '../../detail/mixin';
  import { COLUMNS_DETAIL } from '../../detail/constant/columns';
  import Api from '../service/api';

  export default {
    name: 'ResultDetail',
    mixins: [mixin],
    props: {
      updateRow: {
        type: Object,
        default: () => ({}),
      },
      isEdit: {
        type: Boolean,
        default: true,
      },
    },
    data() {
      return {
        listTypeInfo: {},
        formData: {
          ref: null,
          rules: {},
          fieldList: SEARCH_FIELD_LIST_RESULT_DETAIL,
          btnList: [{ label: '查询', type: 'primary', event: 'search' }],
          data: {},
        },
        tableData: [],
        total: 0,
        params: {
          pageNo: 1,
          pageSize: 100,
        },
        columnsSummary: COLUMNS,
        tableDataSummary: [this.updateRow],
        loading: false,
      };
    },
    computed: {
      columns() {
        return [...COLUMNS_DETAIL, ...this.operationColumn];
      },
      searchParams() {
        const { id } = this.updateRow;
        return {
          ...this.formData.data,
          id,
          isError: this.isEdit,
        };
      },
    },
    async created() {
      this.getTableData();
    },
    methods: {
      ...mapActions('upload', ['exportFile']),
      async getTableData() {
        try {
          this.loading = true;
          const { id } = this.updateRow;
          const [{ data }, { data: dataSummary }] = await Promise.all([
            Api.baseApi(this.searchParams, 'batchDetail'),
            Api.baseApi({ id, isError: this.isEdit }, 'errorCollect'),
          ]);
          this.tableData = data;
          this.tableDataSummary = [dataSummary];
        } finally {
          this.loading = false;
        }
      },
      async handleEvent(evName, val) {
        switch (evName) {
          case 'tranTime':
            this.formData.data.tranTimeStart = val ? val[0] : '';
            this.formData.data.tranTimeEnd = val ? val[1] : '';
            break;
          default:
            break;
        }
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'search':
            this.getTableData();
            break;
          default:
            break;
        }
      },
    },
  };
</script>
<style lang="scss" scoped>
  ::v-deep {
    .elm-form {
      border-bottom: 1px solid #eee;
    }
  }
  .title-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 15px;
    .title {
      font-size: 16px;
      font-weight: bold;
      color: #333333;
      line-height: 22px;
      padding-left: 10px;
      border-left: 3px solid #2d73da;
    }
  }
</style>
