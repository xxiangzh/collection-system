<template>
  <el-dialog title="收费项明细" lock-scroll class="normal-dialog" :visible.sync="detailVisible" @close="$emit('input', false)">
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
        detailVisible: true,
        columns: [
          {
            label: '收费项',
            prop: 'projectName',
            showOverflowTooltip: true,
          },
          {
            label: '基本费',
            prop: 'projectName',
            showOverflowTooltip: true,
          },
          {
            label: '违约金',
            prop: 'projectName',
            showOverflowTooltip: true,
          },
          {
            label: '应收小计',
            prop: 'projectName',
            showOverflowTooltip: true,
          },
        ],
      };
    },
    methods: {},
  };
</script>

<style scoped></style>
