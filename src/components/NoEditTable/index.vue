<!--
 * @Author: wyf
 * @Date: 2021-12-13 14:43:42
 * @LastEditTime: 2021-12-27 15:19:43
 * @LastEditors: Please set LastEditors
 * @Description: 适用于弹窗table（无需编辑，纯展示table）
-->
<template>
  <el-dialog
    :title="title"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogData.show"
    :width="combineData.width"
    append-to-body
  >
    <elm-table
      v-loading="isLoading"
      border
      @pageChange="getTableList"
      :columns="combineData.columns"
      :data="tableData"
      :total="total"
      :showPagination="combineData.showPagination"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      :max-height="dialogData.maxHeight"
    />
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { QUERY_DATA } from '@/store/Enums';
  import { COLUMNS_LOG } from './columns';

  export default {
    name: 'DialogForm',
    props: {
      dialogData: {
        type: Object,
        default: () => ({
          show: false,
        }),
      },
    },
    data() {
      return {
        combineData: {
          title: '日志',
          columns: COLUMNS_LOG,
          showPagination: true,
          params: {},
          typeName: undefined,
          width: '800px',
        },
        tableData: [],
        total: 0,
        params: QUERY_DATA,
        isLoading: false,
      };
    },
    computed: {
      title() {
        return this.dialogData.title || '日志';
      },
    },
    mounted() {
      this.combineData = { ...this.combineData, ...this.dialogData };
      this.getTableList();
    },
    methods: {
      ...mapActions('logs', ['getlogsData']),
      async getTableList() {
        try {
          this.isLoading = true;
          if (this.dialogData.useData) {
            this.tableData = this.dialogData.useData.slice(
              (this.params.pageNo - 1) * this.params.pageSize,
              this.params.pageNo * this.params.pageSize
            );
            this.total = this.dialogData.useData.length;
            return;
          }
          const logsData = await this.getlogsData({
            params: { ...this.params, ...this.combineData.params },
            typeName: this.combineData.typeName,
          });
          if (this.dialogData.type === 'detail') {
            this.tableData = logsData?.productDetails || logsData || [];
            return;
          }
          this.tableData = logsData?.records || logsData;
          this.total = logsData.total ?? 0;
        } finally {
          this.isLoading = false;
        }
      },
    },
  };
</script>
