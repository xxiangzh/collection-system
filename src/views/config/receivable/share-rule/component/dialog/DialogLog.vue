<template>
  <el-dialog title="操作日志" lock-scroll class="normal-dialog" :visible.sync="logVisible" @close="$emit('input', false)">
    <elm-table border max-height="550px" :columns="columns" :data="logData" :highlight-current-row="false" />
  </el-dialog>
</template>

<script>
  // import { mapActions } from 'vuex';

  export default {
    name: 'DialogForm',
    props: {
      logData: {
        type: Array,
        default: () => [],
      },
    },
    data() {
      return {
        logVisible: true,
        // tableData: [],
        columns: [
          {
            label: '序号',
            prop: 'id',
            width: 50,
            showOverflowTooltip: true,
          },
          {
            label: '操作摘要',
            prop: 'summary',
            width: 120,
            showOverflowTooltip: true,
          },
          {
            label: '具体内容',
            prop: 'remark',
            // width: 300,
            showOverflowTooltip: true,
          },
          {
            label: '操作人',
            prop: 'createBy',
            width: 80,
            showOverflowTooltip: true,
          },
          {
            label: '操作时间',
            prop: 'createTime',
            width: 170,
            showOverflowTooltip: true,
          },
        ],
      };
    },
    mounted() {
      // this.getTableList();
    },
    methods: {
      // ...mapActions('logs', ['getlogsData']),
      // async getTableList() {
      //   const data = await this.getlogsData({ params: { shareRuleId: this.updateRow.shareRuleId || 0 } });
      //   this.tableData = data;
      // },
    },
  };
</script>

<style scoped></style>
