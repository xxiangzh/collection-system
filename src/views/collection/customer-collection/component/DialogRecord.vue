<template>
  <el-dialog
    title="催收详情"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="1000px"
    @close="$emit('input', false)"
  >
    <elm-table
      v-loading="isLoading"
      border
      max-height="600"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      :hide-on-single-page="true"
      @pageChange="getTableList"
    />
  </el-dialog>
</template>

<script>
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { COLUMNS_LOGS } from '../constant/columns';
  import api from '../constant/api';

  export default {
    name: 'DialogRecord',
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
        params: {
          pageNo: 1,
          pageSize: 100,
        },
        columns: COLUMNS_LOGS,
      };
    },
    async mounted() {
      await useDictionary('CLTBEH');
      this.getTableList();
    },
    methods: {
      async getTableList() {
        this.isLoading = true;
        const { projectId, customerId, customerType, chargeObjectId, chargeObjectType } = this.updateRow;
        const {
          data: { records, total },
        } = await api.baseApi(
          {
            ...this.params,
            executeStatus: '',
            projectId,
            customerId,
            customerType,
            chargeObjectId,
            chargeObjectType,
          },
          'taskRecord'
        );
        this.isLoading = false;
        this.tableData = records;
        this.total = total;
      },
    },
  };
</script>
