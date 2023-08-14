<template>
  <el-dialog
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="800px"
    @close="$emit('input', false)"
  >
    <p class="title" v-if="updateRow.source !== 'switchLogs'">策略名称: {{ updateRow.name }}</p>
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
  import { UPDATE_LOGS_COLUMNS, ASSIGN_LOGS_COLUMNS, SWITCH_LOGS_COLUMNS } from '../constant/columns';
  import api from '../constant/api';

  export default {
    name: 'DialogTable',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    computed: {
      dialogTitle() {
        return this.updateRow.source === 'modifyLogs'
          ? '修改日志'
          : this.updateRow.source === 'assignLogs'
          ? '分配日志'
          : '减免策略使用详情';
      },
      columns() {
        return this.updateRow.source === 'modifyLogs'
          ? UPDATE_LOGS_COLUMNS
          : this.updateRow.source === 'assignLogs'
          ? ASSIGN_LOGS_COLUMNS
          : SWITCH_LOGS_COLUMNS;
      },
    },
    data() {
      return {
        dialogVisible: true,
        isLoading: true,
        tableData: [],
        total: 0,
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
            ruleId: this.updateRow.id,
            ...this.params,
          },
          this.updateRow.source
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
