<template>
  <el-dialog title="日志" lock-scroll class="normal-dialog arrearage" :visible.sync="dialogData.show" width="800px">
    <elm-table
      border
      @pageChange="getTableList"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
    />
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { QUERY_DATA } from '@/store/Enums';
  import { COLUMNS_LOG } from '../constant/columns';

  export default {
    name: 'DialogForm',
    props: ['dialogData'],
    data() {
      return {
        columns: COLUMNS_LOG,
        tableData: [],
        total: 0,
        params: QUERY_DATA,
      };
    },
    watch: {
      'dialogData.show': {
        handler(val) {
          val && this.getTableList();
        },
      },
    },
    methods: {
      ...mapActions('logs', ['getlogsData']),
      async getTableList() {
        const logsData = await this.getlogsData({ params: { ...this.params, id: this.dialogData.data.id || 0 } });
        this.tableData = logsData ? logsData.records : [];
        this.total = logsData ? logsData.total : 0;
      },
    },
  };
</script>
