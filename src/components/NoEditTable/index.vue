<!--
 * @Author: wyf
 * @Date: 2021-12-13 14:43:42
 * @LastEditTime: 2021-12-20 18:09:48
 * @LastEditors: Please set LastEditors
 * @Description: 适用于弹窗table（无需编辑，纯展示table）
-->
<template>
  <el-dialog
    :title="title"
    lock-scroll
    class="normal-dialog arrearage"
    :visible.sync="dialogData.show"
    :width="combineData.width"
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
          const logsData = await this.getlogsData({
            params: { ...this.params, ...this.combineData.params },
            typeName: this.combineData.typeName,
          });
          if (this.dialogData.type === 'detail') {
            this.tableData = logsData?.productDetails || [];
            console.log(this.tableData, 'this.tableData');
            return;
          }
          this.tableData = logsData?.records || logsData;
        } finally {
          this.isLoading = false;
        }
      },
    },
  };
</script>
