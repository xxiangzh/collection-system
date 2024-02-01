<template>
  <el-dialog
    title="开收据"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogRefundShow"
    width="800px"
    append-to-body
  >
    <div>
      <!-- <div class="refund-dialog-header">
        <span class="refund-dialog-total">开票总额：</span>
        <span class="refund-dialog-amount">
          {{ refundAmountTotal }}
        </span>
        <span class="refund-dialog-total">元</span>
      </div> -->
      <el-table
        ref="multipleTable"
        :data="tableData"
        tooltip-effect="dark"
        style="width: 100%"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55" :selectable="(row) => row.totalAmount * 1 > row.receiptAmount * 1">
        </el-table-column>
        <el-table-column prop="productName" label="收费项" minWidth="100px" show-overflow-tooltip></el-table-column>
        <el-table-column prop="receivableMonth" label="应收月份" minWidth="110px" show-overflow-tooltip></el-table-column>
        <el-table-column prop="totalAmount" label="实收金额" minWidth="110px" show-overflow-tooltip></el-table-column>
        <el-table-column prop="receiptAmount" label="已开金额" minWidth="110px" show-overflow-tooltip></el-table-column>
        <el-table-column prop="availableAmount" label="剩余可开金额" minWidth="110px" show-overflow-tooltip></el-table-column>
        <el-table-column prop="availableAmount" label="本次开具金额" minWidth="110px" show-overflow-tooltip></el-table-column>
        <!-- <el-table-column label="剩余可开金额" width="180px">
          <template slot-scope="scope">
            <el-input-number
              v-model="scope.row.availableAmount"
              v-inputLimit="{ limit: 2, type: '+' }"
              :precision="2"
              :controls="false"
              disabled
            ></el-input-number>
          </template>
        </el-table-column> -->
        <!-- @blur="getRefundAmountTotal" -->
        <!-- <el-table-column label="备注" width="180px">
          <template slot-scope="scope">
            <el-input v-model="scope.row.remark" :disabled="!scope.row.checked"></el-input>
          </template>
        </el-table-column> -->
      </el-table>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" :disabled="!selectRows.length" @click="handleClick('save')" v-preventReClick>开收据</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import { fetch } from '../service/interactors';

  export default {
    name: 'DialogInvoicing',
    props: {
      dialogData: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogRefundShow: true,
        tableData: [],
        selectRows: [],
        refundAmountTotal: 0,
      };
    },
    mounted() {
      this.init();
    },

    methods: {
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      ...mapActions('table', ['getTableData']),

      async init() {
        const { productDetails } = (await fetch({ serialNo: this.dialogData.no, isQueryReceipt: true }, 'charge-detail')) || [];
        if (productDetails.length > 0) {
          productDetails.forEach((el) => {
            el.availableAmount = this.Big(el.totalAmount).minus(el.receiptAmount).toNumber().toFixed(2);
            el.remark = '';
          });
          this.tableData = productDetails;
          this.$refs.multipleTable.toggleAllSelection();
        }
      },

      handleSelectionChange(rows) {
        if (!this.tableData?.length) {
          return;
        }
        this.selectRows = rows;
        this.tableData.forEach((el) => {
          el.checked = false;
          el.remark = '';
        });
        rows.forEach((el) => {
          el.checked = true;
          // el.refundAmount = el.availableAmount;
        });
        // this.getRefundAmountTotal();
      },

      // checkRefundAmount() {
      //   const cantRefund = this.tableData
      //     .filter((el) => el.checked)
      //     .some((el) => {
      //       if (el.availableAmount > el.totalAmount) {
      //         this.$message.error('开收据金额不能大于剩余可开金额');
      //         return true;
      //       }
      //       // if (!el.availableAmount) {
      //       //   this.$message.error('请输入开票金额');
      //       //   return true;
      //       // }
      //       return false;
      //     });
      //   if (!cantRefund) {
      //     this.getRefundAmountTotal();
      //   }
      //   return cantRefund;
      // },

      // getRefundAmountTotal() {
      //   this.refundAmountTotal = this.tableData
      //     .filter((el) => el.checked)
      //     .reduce((prev, curr) => {
      //       return this.Big(prev).plus(curr.availableAmount || 0);
      //     }, this.Big(0))
      //     .toNumber();
      // },

      async handleClick(evName) {
        switch (evName) {
          case 'cancel':
            this.$emit('input', false);
            break;
          case 'save':
            // if (this.checkRefundAmount()) {
            //   return;
            // }
            const params = {
              chargeObjectId: this.dialogData.chargeObjectId,
              chargeObjectType: this.dialogData.chargeObjectType,
              serialNo: this.dialogData.no,
              projectId: this.dialogData.projectId,
              details: this.tableData
                .filter((el) => el.checked)
                .map((el) => {
                  return {
                    productId: el.productId,
                    productName: el.productName,
                    amount: el.availableAmount,
                    receivableMonth: el.receivableMonth,
                  };
                }),
              receiptRemark: this.dialogData.receiptRemark,
            };
            await fetch(params, 'create-receipt');
            this.getTableData();
            this.$message.success('操作成功');
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  .normal-dialog {
    .refund-dialog-header {
      margin-bottom: 10px;
      color: $--color-text-primary;
      .refund-dialog-total {
        font-weight: 600;
        font-size: 16px;
      }
      .refund-dialog-amount {
        color: #f55023;
        font-weight: bolder;
      }
    }
  }
</style>
