<template>
  <div>
    <el-table
      :data="tableData"
      ref="tableData"
      v-loading="false"
      border
      :span-method="rowMerge"
      height="calc(90vh - 140px)"
      highlight-current-row
    >
      <el-table-column prop="productName" label="收费项">
        <template slot-scope="scope">
          <!-- :indeterminate="scope.row.isIndeterminate" -->
          <!-- v-model="scope.row.isCheckAll" -->
          <el-checkbox
            :indeterminate="
              !(scope.row.isCheckBasic && tableData[scope.$index + 1].isCheckPenalty) &&
              (scope.row.isCheckBasic || tableData[scope.$index + 1].isCheckPenalty)
            "
            :value="scope.row.isCheckBasic && tableData[scope.$index + 1].isCheckPenalty"
            @change="(flag) => bothChange(flag, scope.row, tableData[scope.$index + 1])"
          ></el-checkbox>
          {{ scope.row.productName }}
        </template>
      </el-table-column>
      <el-table-column prop="lineType" label="费用类别">
        <template slot-scope="scope">
          <div v-if="scope.row.lineType === '基本费'">
            <el-checkbox v-model="scope.row.isCheckBasic"> </el-checkbox>
            {{ scope.row.lineType }}
          </div>
          <div v-else>
            <el-checkbox v-model="scope.row.isCheckPenalty"> </el-checkbox>
            {{ scope.row.lineType }}
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="originalProductAmount" label="初始金额">
        <template slot-scope="scope">
          <span>{{ scope.row.lineType === '基本费' ? scope.row.originalProductAmount : '0' }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column prop="unit" label="调整金额" min-width="120">
        <template slot-scope="scope">
          <el-input v-model="scope.row.unit" v-if="!allDisabled" size="mini"></el-input>
          <div v-else>{{ scope.row.unit }}</div>
        </template>
      </el-table-column> -->
      <el-table-column prop="productPayableAmount" label="应收金额">
        <template slot-scope="scope">
          <div>{{ scope.row.lineType === '基本费' ? scope.row.productPayableAmount : scope.row.penalPayableAmount }}</div>
        </template>
      </el-table-column>
      <el-table-column prop="penalPaidAmount" label="已收金额">
        <template slot-scope="scope">
          <div>{{ scope.row.lineType === '基本费' ? scope.row.productPaidAmount : scope.row.penalPaidAmount }}</div>
        </template>
      </el-table-column>
      <el-table-column prop="summary" label="未缴费">
        <template slot-scope="scope">
          <div>{{ scope.row.lineType === '基本费' ? scope.row.productPendingAmount : scope.row.penalPendingAmount }}</div>
        </template>
      </el-table-column>
      <el-table-column prop="summary" label="状态">
        <template slot-scope="scope">
          <div><ElmBadge :status="getFeeStatusStr(scope.row, 'status')" :text="getFeeStatusStr(scope.row, 'text')" /></div>
        </template>
      </el-table-column>
      <el-table-column label="操作">
        <template slot-scope="scope">
          <el-button v-if="scope.row.lineType === '基本费'" type="text" @click="$emit('action', 'adjust', scope.row)"
            >调整</el-button
          >
          <el-button v-else type="text" @click="$emit('action', 'liquidated', scope.row)">减免</el-button>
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
    },

    data() {
      return {
        allDisabled: false,
      };
    },

    mounted() {},

    methods: {
      rowMerge({ rowIndex, columnIndex }) {
        if (columnIndex === 0) {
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
        }
      },

      getFeeStatusStr(row, key) {
        let status = '';
        let text = '';
        if (Big(row.payingAmount).toNumber()) {
          status = 'success';
          text = '支付中';
        } else if (!Big(row.payingAmount).toNumber() && !Big(row.pendingAmount).toNumber()) {
          status = 'success';
          text = '已缴';
        } else {
          status = 'error';
          text = '待缴';
        }
        return key === 'text' ? text : status;
      },

      // 收费项勾选
      bothChange(checked, row, nextRow) {
        if (checked) {
          row.isCheckBasic = true;
          nextRow.isCheckPenalty = true;
        } else {
          row.isCheckBasic = false;
          nextRow.isCheckPenalty = false;
        }
      },
    },
  };
</script>

<style lang="scss" scoped></style>
