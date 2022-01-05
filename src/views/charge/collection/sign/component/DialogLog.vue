<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog arrearage"
    :visible.sync="dialogVisible"
    width="800px"
    top="30px"
  >
    <elm-table
      border
      @pageChange="getTableList"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      maxHeight="600px"
    />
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
        this.tableData = data;
        this.total = 0;
      },
      handleClick(evName) {
        switch (evName) {
          case 'cancel':
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
