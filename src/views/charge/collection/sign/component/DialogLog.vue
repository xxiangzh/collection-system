<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog arrearage"
    :visible.sync="dialogVisible"
    width="800px"
  >
    <div class="link-dialog">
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
    </div>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { QUERY_DATA } from '@/store/Enums';
  import { COLUMNS_LOG } from '../constant/columns';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        columns: COLUMNS_LOG,
        tableData: [],
        total: 0,
        params: QUERY_DATA,
      };
    },
    computed: {
      dialogTitle() {
        return '日志';
      },
    },
    async created() {
      this.getTableList();
    },
    methods: {
      ...mapActions('logs', ['getlogsData']),
      async getTableList() {
        const data = await this.getlogsData({ params: { ...this.params, id: this.updateRow.id || 0 } });
        console.log(data);
      },
    },
  };
</script>
