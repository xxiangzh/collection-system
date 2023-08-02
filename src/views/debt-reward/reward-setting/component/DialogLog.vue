<template>
  <el-dialog :title="dialogData.title" lock-scroll class="normal-dialog" :visible.sync="dialogData.show">
    <div class="reward-name">分润配置名称：{{ this.dialogData.data.clearName }}</div>
    <elm-table
      v-loading="isLoading"
      border
      @pageChange="getTableList"
      :columns="columns"
      :data="tableData"
      :total="total"
      :showPagination="false"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
    />
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';

  export default {
    name: 'DialogForm',
    props: ['dialogData'],
    data() {
      return {
        tableData: [],
        total: 0,
        isLoading: false,
        columns: [
          {
            label: '操作字段',
            prop: 'modifyType',
            showOverflowTooltip: true,
          },
          {
            label: '修改前值',
            prop: 'modifyBefore',
            showOverflowTooltip: true,
          },
          {
            label: '修改后值',
            prop: 'modifyAfter',
            showOverflowTooltip: true,
          },
          {
            label: '修改时间',
            prop: 'createTime',
            showOverflowTooltip: true,
          },
          {
            label: '修改人',
            prop: 'createBy',
            showOverflowTooltip: true,
          },
        ],
      };
    },
    created() {
      this.getTableList();
    },
    methods: {
      ...mapActions('logs', ['getlogsData']),

      async getTableList() {
        try {
          this.isLoading = true;
          this.tableData = await this.getlogsData({ params: { id: this.dialogData?.data?.id } });
        } finally {
          this.isLoading = false;
        }
      },
    },
  };
</script>
