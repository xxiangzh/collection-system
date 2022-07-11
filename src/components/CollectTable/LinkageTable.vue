<template>
  <div>
    <el-table
      :data="tableData"
      ref="tableData"
      v-loading="loading"
      border
      :span-method="rowMerge"
      max-height="550px"
      highlight-current-row
    >
      <el-table-column label="收费项" min-width="100px">
        <template slot-scope="scope">
          <!-- :indeterminate="
              !(scope.row.isCheckBasic && tableData[scope.$index + 1].isCheckPenalty) &&
              (scope.row.isCheckBasic || tableData[scope.$index + 1].isCheckPenalty)
            " -->
          <el-checkbox
            :disabled="
              getFeeStatusStr(scope.row.productPayingAmount, scope.row.productPendingAmount, 'status') === 'success' &&
              getFeeStatusStr(scope.row.penalPayingAmount, scope.row.penalPendingAmount, 'status') === 'success'
            "
            :value="scope.row.isCheckBasic || (tableData[scope.$index + 1] && tableData[scope.$index + 1].isCheckPenalty)"
            @change="(flag) => bothChange(flag, scope.row, tableData[scope.$index + 1])"
          ></el-checkbox>
          {{ scope.row.productName }}
        </template>
      </el-table-column>
      <el-table-column label="费用类别">
        <template slot-scope="scope">
          <div v-if="scope.row.lineType === '基本费'">
            <el-checkbox
              v-model="scope.row.isCheckBasic"
              v-if="isExistPenal(scope.row)"
              :disabled="getFeeStatusStr(scope.row.productPayingAmount, scope.row.productPendingAmount, 'status') === 'success'"
              @change="$emit('customAmount')"
            >
            </el-checkbox>
            {{ scope.row.lineType }}
          </div>
          <div v-else>
            <el-checkbox
              v-model="scope.row.isCheckPenalty"
              :disabled="getFeeStatusStr(scope.row.penalPayingAmount, scope.row.penalPendingAmount, 'status') === 'success'"
              @change="$emit('customAmount')"
            >
            </el-checkbox>
            {{ scope.row.lineType }}
          </div>
        </template>
      </el-table-column>
      <!-- <el-table-column label="计费开始时间" min-width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.feeStartDate || '-' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="计费结束时间" min-width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.feeEndDate || '-' }}</span>
        </template>
      </el-table-column> -->
      <el-table-column label="调整前应收金额" min-width="100px" show-overflow-tooltip>
        <template slot-scope="scope">
          <span>{{ scope.row.lineType === '基本费' ? scope.row.originalProductAmount : scope.row.penalPayableAmount }}</span>
        </template>
      </el-table-column>
      <el-table-column label="调整金额" show-overflow-tooltip>
        <template slot-scope="scope">
          <span>{{
            scope.row.lineType === '基本费'
              ? Big(scope.row.productPayableAmount).minus(scope.row.originalProductAmount).toNumber().toFixed(2)
              : scope.row.penalDeductionAmount
          }}</span>
        </template>
      </el-table-column>
      <el-table-column label="调整后应收金额" min-width="100px" show-overflow-tooltip>
        <template slot-scope="scope">
          <div>{{ scope.row.lineType === '基本费' ? scope.row.productPayableAmount : scope.row.penalPayableAmount }}</div>
        </template>
      </el-table-column>
      <el-table-column label="已收金额" show-overflow-tooltip>
        <template slot-scope="scope">
          <div>{{ scope.row.lineType === '基本费' ? scope.row.productPaidAmount : scope.row.penalPaidAmount }}</div>
        </template>
      </el-table-column>
      <el-table-column label="未缴费" show-overflow-tooltip>
        <template slot-scope="scope">
          <div v-if="scope.row.lineType === '基本费'" :class="{ red: scope.row.productPendingAmount / 1 > 0 }">
            {{ scope.row.productPendingAmount }}</div
          >
          <div v-else :class="{ red: scope.row.penalPendingAmount / 1 > 0 }">{{ scope.row.penalPendingAmount }} </div>
        </template>
      </el-table-column>
      <!-- <el-table-column label="状态">
        <template slot-scope="scope">
          <div v-if="scope.row.lineType === '基本费'">
            <ElmBadge
              :status="getFeeStatusStr(scope.row.productPayingAmount, scope.row.productPendingAmount, 'status')"
              :text="getFeeStatusStr(scope.row.productPayingAmount, scope.row.productPendingAmount, 'text')"
            />
          </div>
          <div v-else>
            <ElmBadge
              :status="getFeeStatusStr(scope.row.penalPayingAmount, scope.row.penalPendingAmount, 'status')"
              :text="getFeeStatusStr(scope.row.penalPayingAmount, scope.row.penalPendingAmount, 'text')"
            />
          </div>
        </template>
      </el-table-column> -->
      <el-table-column label="操作">
        <template slot-scope="scope">
          <el-button
            v-if="scope.row.lineType === '基本费'"
            type="text"
            :disabled="scope.row.productPayingAmount / 1 || !(scope.row.productPendingAmount / 1) ? true : false"
            @click="$emit('action', 'adjust', scope.row)"
            >调整</el-button
          >
          <el-button
            v-else
            type="text"
            :disabled="scope.row.penalPayingAmount / 1 || !(scope.row.penalPendingAmount / 1) ? true : false"
            @click="$emit('action', 'liquidated', scope.row)"
            >减免</el-button
          >
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
  import Big from 'big.js';

  export default {
    name: 'LinkageTable',
    props: {
      tableData: {
        type: Array,
        default: () => [],
      },
      loading: {
        type: Boolean,
        default: false,
      },
    },

    data() {
      return {
        // customAmount: 0,
      };
    },

    mounted() {},

    methods: {
      rowMerge({ rowIndex, columnIndex, row }) {
        if (this.isExistPenal(row) && columnIndex === 0) {
          if (rowIndex % 2 === 0) {
            return {
              rowspan: 2,
              colspan: 1,
            };
          } else {
            return {
              rowspan: 0,
              colspan: 0,
            };
          }
        } else if (!this.isExistPenal(row) && row.lineType === '基本费') {
          return {
            rowspan: 2,
            colspan: 1,
          };
        } else if (!this.isExistPenal(row) && row.lineType === '违约金') {
          return {
            rowspan: 0,
            colspan: 0,
          };
        }
      },

      // penalPayingAmount 违约金支付中 penalPendingAmount 违约金待缴  productPayingAmount 基本费支付中  productPendingAmount 基本费待支付
      getFeeStatusStr(paying, pending, key) {
        let status = '';
        let text = '';
        if (Big(paying).toNumber()) {
          status = 'success';
          text = '支付中';
        } else if (!Big(paying).toNumber() && !Big(pending).toNumber()) {
          status = 'success';
          text = '已缴';
        } else {
          status = 'error';
          text = '待缴';
        }
        return key === 'text' ? text : status;
      },

      // 判断是否有违约金，用于隐藏违约金行
      isExistPenal(row) {
        // 利用表格中的五个字段+违约金支付中字段是否为0，判断是否有违约金
        const arr = [
          Number(row.penalPayableAmount),
          Number(row.penalDeductionAmount),
          Number(row.penalPaidAmount),
          Number(row.penalPendingAmount),
          Number(row.penalPayingAmount),
        ];
        return arr.some((item) => item !== 0);
      },

      // 收费项勾选
      bothChange(checked, row, nextRow) {
        if (checked) {
          row.isCheckBasic = !(this.getFeeStatusStr(row.productPayingAmount, row.productPendingAmount, 'status') === 'success');
          nextRow.isCheckPenalty = !(this.getFeeStatusStr(row.penalPayingAmount, row.penalPendingAmount, 'status') === 'success');
        } else {
          row.isCheckBasic = false;
          nextRow.isCheckPenalty = false;
        }
        this.$emit('customAmount');
      },
    },
  };
</script>

<style lang="scss" scoped>
  .red {
    color: red;
  }
</style>
