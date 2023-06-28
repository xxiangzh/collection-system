<template>
  <el-dialog
    title="查询明细"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="700px"
    @close="$emit('input', false)"
  >
    <elm-table
      v-loading="isLoading"
      border
      max-height="600"
      :columns="columns"
      :data="tableData"
      :highlight-current-row="false"
      :span-method="spanMethod"
    />
  </el-dialog>
</template>

<script>
  import { COLUMNS_DETAILS } from '../constant/columns';
  import api from '../constant/api';

  export default {
    name: 'DialogDetail',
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
        columns: COLUMNS_DETAILS,
      };
    },
    async mounted() {
      this.getTableList();
    },
    methods: {
      async getTableList() {
        this.isLoading = true;
        const { projectId, customerId, customerType, chargeObjectId, chargeObjectType } = this.updateRow;
        const {
          data: { billDetails },
        } = await api.baseApi(
          {
            projectId,
            customerId,
            customerType,
            chargeObjectId,
            chargeObjectType,
          },
          'detail'
        );
        this.isLoading = false;
        const arr = [];
        (billDetails || []).forEach((billDetail) => {
          billDetail.billItems.forEach((billItem, index) => {
            arr.push({
              receivableMonth: billDetail.receivableMonth,
              span: index === 0 ? billDetail.billItems.length : 0,
              ...billItem,
            });
          });
        });
        this.tableData = arr;
      },
      spanMethod({ row, columnIndex }) {
        if (columnIndex === 0) {
          if (row.span > 0) {
            return {
              rowspan: row.span,
              colspan: 1,
            };
          } else {
            return {
              rowspan: 0,
              colspan: 0,
            };
          }
        }
      },
    },
  };
</script>
