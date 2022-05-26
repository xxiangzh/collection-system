<template>
  <el-dialog
    title="退款"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogRefundShow"
    width="980px"
  >
    <div>
      <div class="refund-dialog-header">
        <span class="refund-dialog-total">退款总额：</span>
        <span class="refund-dialog-amount">
          {{ refundAmountTotal }}
        </span>
        <span class="refund-dialog-total">元</span>
      </div>
      <el-table
        ref="multipleTable"
        :data="tableData"
        tooltip-effect="dark"
        style="width: 100%"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55"> </el-table-column>
        <el-table-column prop="valuationTypeText" label="计价方案" width="120px" show-overflow-tooltip></el-table-column>
        <el-table-column prop="productName" label="收费项" width="120px" show-overflow-tooltip></el-table-column>
        <el-table-column prop="amount" label="实收金额" width="120px" show-overflow-tooltip></el-table-column>
        <el-table-column prop="refundAmount" label="已退金额" width="120px" show-overflow-tooltip></el-table-column>
        <el-table-column label="退款金额" width="180px">
          <template slot-scope="scope">
            <el-input-number
              v-model="scope.row.refundAvailableAmount"
              :precision="2"
              :controls="false"
              :disabled="!scope.row.checked"
              @blur="getRefundAmountTotal"
            ></el-input-number>
          </template>
        </el-table-column>
        <el-table-column label="备注" width="180px">
          <template slot-scope="scope">
            <el-input v-model="scope.row.remark" :disabled="!scope.row.checked"></el-input>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" :disabled="!selectRows.length" @click="handleClick('save')" v-preventReClick>确定</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import { fetch } from '../service/interactors';

  export default {
    name: 'DialogRefund',
    props: {
      updateRow: {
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

      async init() {
        const data = (await fetch({ serialNo: this.updateRow.no }, 'getOddDetails')) || [];
        if (data.length > 0) {
          data.forEach((el) => {
            el.remark = '';
          });
          this.tableData = data;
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
          // el.refundAmount = el.refundAvailableAmount;
        });
        this.getRefundAmountTotal();
      },

      checkRefundAmount() {
        const cantRefund = this.tableData
          .filter((el) => el.checked)
          .some((el) => {
            if (el.refundAvailableAmount > el.amount) {
              this.$message.error('退款金额不能大于实收金额');
              return true;
            }
            if (!el.refundAvailableAmount) {
              this.$message.error('请输入退款金额');
              return true;
            }
            if (el.refundAvailableAmount <= 0) {
              this.$message.error('退款金额应大于0');
              return true;
            }
            return false;
          });
        if (!cantRefund) {
          this.getRefundAmountTotal();
        }
        return cantRefund;
      },

      getRefundAmountTotal() {
        this.refundAmountTotal = this.tableData
          .filter((el) => el.checked)
          .reduce((prev, curr) => {
            return this.Big(prev).plus(curr.refundAvailableAmount || 0);
          }, this.Big(0))
          .toNumber();
      },

      async handleClick(evName) {
        switch (evName) {
          case 'cancel':
            this.$emit('input', false);
            break;
          case 'save':
            if (this.checkRefundAmount()) {
              return;
            }
            const params = {
              chargeSerialNo: this.updateRow.no,
              projectId: this.updateRow.projectId,
              details: this.tableData
                .filter((el) => el.checked)
                .map((el) => {
                  return {
                    price: el.price,
                    productId: el.productId,
                    productName: el.productName,
                    quantity: el.quantity,
                    refundAmount: el.refundAvailableAmount,
                    remark: el.remark,
                  };
                }),
            };
            await this.handleUpdate({
              params,
              text: '退款成功',
            });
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
      color: #1b355a;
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
