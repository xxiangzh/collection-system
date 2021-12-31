<template>
  <el-dialog title="收费项明细" lock-scroll class="normal-dialog arrearage" :visible.sync="dialogData.show" width="800px">
    <elm-table border :columns="columns" :data="tableData" :highlight-current-row="false" />
  </el-dialog>
</template>

<script lang="jsx">
  import { COLUMNS_PRODUCT } from '../constant/columns';
  import Api from '../service/api';

  export default {
    name: 'DialogProduct',
    props: ['dialogData'],
    data() {
      return {
        columns: COLUMNS_PRODUCT,
        tableData: [],
      };
    },
    watch: {
      'dialogData.show': {
        handler(val) {
          val && this.getTableList();
        },
      },
    },
    methods: {
      async getTableList() {
        const { data } = await Api.baseApi({ serialNo: this.dialogData?.data?.serialNo }, 'productNamesDetail');
        this.tableData = data.productDetails ?? [];
      },
    },
  };
</script>
