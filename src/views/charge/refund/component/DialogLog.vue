<template>
  <el-dialog title="操作日志" lock-scroll class="normal-dialog" :visible.sync="logVisible" @close="$emit('input', false)">
    <elm-table border :columns="columns" :data="tableData" :highlight-current-row="false" />
  </el-dialog>
</template>

<script>
  export default {
    name: 'DialogForm',
    props: {
      tableData: {
        type: Array,
        default: () => [],
      },
    },
    data() {
      return {
        logVisible: true,
        columns: [
          {
            label: '序号',
            prop: 'projectName',
            width: 50,
            showOverflowTooltip: true,
          },
          {
            label: '操作摘要',
            prop: 'projectName',
            width: 120,
            showOverflowTooltip: true,
          },
          {
            label: '具体内容',
            prop: 'projectName',
            // width: 300,
            showOverflowTooltip: true,
          },
          {
            label: '操作人',
            prop: 'projectName',
            width: 80,
            showOverflowTooltip: true,
          },
          {
            label: '操作时间',
            prop: 'projectName',
            width: 170,
            showOverflowTooltip: true,
          },
        ],
      };
    },
    methods: {},
  };
</script>

<style scoped></style>
