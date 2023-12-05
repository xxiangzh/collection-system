<template>
  <el-dialog
    title="收费项版本"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="900px"
    @close="$emit('input', false)"
  >
    <elm-table
      v-loading="isLoading"
      border
      :columns="columns"
      :data="tableData"
      :showPagination="false"
      :highlight-current-row="false"
      :maxHeight="500"
    />
  </el-dialog>
</template>

<script lang="jsx">
  import { getPriceLog } from '../service/interactors';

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
        isLoading: false,
        tableData: [],
        columns: [
          {
            label: '版本',
            prop: 'version',
            showOverflowTooltip: true,
          },
          {
            label: '版本修改内容',
            prop: 'contentList',
            showOverflowTooltip: true,
            minWidth: 250,
            render: (h, { row }) => row.contentList.map((item) => <div>{item}</div>),
          },
          {
            label: '修改账号',
            prop: 'createBy',
            showOverflowTooltip: true,
          },
          {
            label: '修改时间',
            prop: 'createTime',
            minWidth: 150,
            showOverflowTooltip: true,
          },
        ],
      };
    },
    async created() {
      try {
        this.isLoading = true;
        this.tableData = await getPriceLog({ id: this.updateRow.productId });
        this.isLoading = false;
      } catch (error) {
        this.isLoading = false;
      }
    },
  };
</script>
