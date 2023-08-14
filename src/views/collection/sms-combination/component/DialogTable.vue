<template>
  <el-dialog
    title="修改日志"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="800px"
    @close="$emit('input', false)"
  >
    <p class="title">短信组合名称: {{ updateRow.name }}</p>
    <elm-table
      v-loading="isLoading"
      border
      max-height="600"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :pager-count="5"
      :hide-on-single-page="true"
      @pageChange="getTableList"
    />
  </el-dialog>
</template>

<script>
  import { UPDATE_LOGS_COLUMNS } from '../constant/columns';
  import api from '../constant/api';

  export default {
    name: 'DialogTable',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        isLoading: true,
        tableData: [],
        total: 0,
        columns: UPDATE_LOGS_COLUMNS,
        params: {
          pageNo: 1,
          pageSize: 10,
        },
      };
    },
    mounted() {
      this.getTableList();
    },
    methods: {
      async getTableList() {
        this.isLoading = true;
        const {
          data: { records, total },
        } = await api.baseApi(
          {
            id: this.updateRow.id,
            ...this.params,
          },
          'modifyLogs'
        );
        this.isLoading = false;
        this.tableData = records;
        this.total = total;
      },
    },
  };
</script>

<style lang="scss" scoped>
  .title {
    font-size: 16px;
    font-weight: bolder;
    color: $--color-text-primary;
    margin-bottom: 20px;
  }
</style>
