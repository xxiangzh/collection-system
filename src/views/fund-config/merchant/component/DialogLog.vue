<template>
  <el-dialog
    title="操作日志"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="800px"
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
      :pager-count="5"
      :hide-on-single-page="true"
      @pageChange="getTableList"
    />
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';

  export default {
    name: 'DialogLog',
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
        columns: [
          {
            label: '序号',
            prop: 'index',
            width: 50,
            showOverflowTooltip: true,
          },
          {
            label: '修改内容',
            prop: 'content',
            showOverflowTooltip: true,
          },
          {
            label: '操作人',
            prop: 'createBy',
            width: 100,
            showOverflowTooltip: true,
          },
          {
            label: '修改时间',
            prop: 'createTime',
            width: 160,
          },
        ],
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
      ...mapActions('logs', ['getlogsData']),

      async getTableList() {
        this.isLoading = true;
        const logsData = await this.getlogsData({ params: { id: this.updateRow.id } });
        this.isLoading = false;
        this.tableData = logsData ?? [];
        this.total = logsData.total ?? 0;
      },
    },
  };
</script>

<style lang="scss" scoped></style>
