<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="400px"
  >
    <div>
      <elm-table border :columns="columns" :data="tableData" :highlight-current-row="false" :showPagination="false" />
    </div>
  </el-dialog>
</template>

<script lang="jsx">
  export default {
    name: 'DialogForm',
    props: {
      data: {
        type: Array,
        default: () => [],
      },
    },
    data() {
      return {
        dialogVisible: true,
        columns: [
          {
            label: '阶梯用量',
            prop: 'receivableDate',
            showOverflowTooltip: true,
            render: (h, { row }) =>
              !row.end ? (
                <span>{row.start}以上</span>
              ) : (
                <span>
                  {row.start} - {row.end}
                </span>
              ),
          },
          {
            label: '单价',
            prop: 'price',
            showOverflowTooltip: true,
          },
        ],
        tableData: [],
      };
    },
    computed: {
      dialogTitle() {
        return '价格详情';
      },
    },
    created() {
      this.tableData = this.data;
    },
    methods: {
      // 处理表单点击事件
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
