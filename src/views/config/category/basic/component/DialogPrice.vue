<template>
  <el-dialog
    title="价格版本"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="650px"
    @close="$emit('input', false)"
  >
    <elm-table
      v-loading="isLoading"
      border
      :columns="columns"
      :data="tableData"
      :showPagination="false"
      :highlight-current-row="false"
    />
  </el-dialog>
</template>

<script>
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
            label: '计费单价',
            prop: 'priceSnapshot',
            showOverflowTooltip: true,
          },
          {
            label: '修改账号',
            prop: 'createBy',
            showOverflowTooltip: true,
          },
          {
            label: '保存时间',
            prop: 'createTime',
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
