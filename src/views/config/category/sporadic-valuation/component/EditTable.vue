<template>
  <div>
    <el-table v-loading :data="tableData" max-height="550px" border style="width: 100%" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="50"> </el-table-column>
      <el-table-column prop="projectName" label="物业项目" show-overflow-tooltip></el-table-column>

      <el-table-column label="是否浮动" width="90">
        <template slot-scope="scope">
          <span v-if="!scope.row.isSave">
            {{ scope.row.isFloat ? '是' : '否' }}
          </span>
          <span v-if="scope.row.isSave">
            <el-select
              v-model="scope.row.isFloat"
              placeholder="请选择"
              @change="(e) => changeFloat(e, scope.row)"
              style="width: auto"
            >
              <el-option label="是" :value="true"> </el-option>
              <el-option label="否" :value="false"> </el-option>
            </el-select>
          </span>
        </template>
      </el-table-column>

      <el-table-column label="浮动方式" width="120">
        <template slot-scope="scope">
          <span v-if="!scope.row.isSave">
            {{ scope.row.floatTypeText ? scope.row.floatTypeText : '-' }}
          </span>
          <span v-if="scope.row.isSave">
            <el-select
              v-model="scope.row.floatType"
              placeholder="请选择"
              :disabled="!scope.row.isFloat"
              @change="() => changeFloatType(scope.row)"
            >
              <el-option v-for="item in priceList" :key="item.value" :label="item.label" :value="item.value"> </el-option>
            </el-select>
          </span>
        </template>
      </el-table-column>

      <el-table-column label="浮动下限数值" width="140">
        <template slot-scope="scope">
          <span v-if="!scope.row.isSave">
            {{ floatLowLimitFn(scope.row) }}
          </span>
          <span v-if="scope.row.isSave">
            <div class="adjust-form-item__unit">
              <el-input-number
                v-model="scope.row.floatLowLimit"
                :controls="false"
                :precision="2"
                :max="9999999999"
                :min="0"
                :disabled="!scope.row.isFloat"
                style="width: 100px"
                placeholder="请输入数值"
              >
              </el-input-number>
              <span v-if="scope.row.floatType === 'PERCENT'">%</span>
            </div>
          </span>
        </template>
      </el-table-column>

      <el-table-column label="浮动上限数值" width="140">
        <template slot-scope="scope">
          <span v-if="!scope.row.isSave">
            {{ floatUpLimitFn(scope.row) }}
          </span>
          <span v-if="scope.row.isSave">
            <div class="adjust-form-item__unit">
              <el-input-number
                v-model="scope.row.floatUpLimit"
                :controls="false"
                :precision="2"
                :max="9999999999"
                :min="0"
                :disabled="!scope.row.isFloat"
                style="width: 100px"
                placeholder="请输入数值"
              >
              </el-input-number>
              <span v-if="scope.row.floatType === 'PERCENT'">%</span>
            </div>
          </span>
        </template>
      </el-table-column>

      <el-table-column label="是否开票" width="90">
        <template slot-scope="scope">
          <span v-if="!scope.row.isSave">
            {{ scope.row.isOpenInvoice ? '是' : '否' }}
          </span>
          <span v-if="scope.row.isSave">
            <el-select
              v-model="scope.row.isOpenInvoice"
              placeholder="请选择"
              @change="(e) => changeOpenInvoice(e, scope.row)"
              style="width: auto"
            >
              <el-option label="是" :value="true"> </el-option>
              <el-option label="否" :value="false"> </el-option>
            </el-select>
          </span>
        </template>
      </el-table-column>

      <el-table-column label="税率" width="120">
        <template slot-scope="scope">
          <span v-if="!scope.row.isSave">
            {{ scope.row.taxRate ? scope.row.taxRate + '%' : '-' }}
          </span>
          <span v-if="scope.row.isSave">
            <el-input-number
              v-model="scope.row.taxRate"
              :controls="false"
              :precision="2"
              :disabled="!scope.row.isOpenInvoice"
              :min="0"
              :max="100"
              style="width: 80px"
              placeholder="请输入数值"
            >
            </el-input-number>
            <span>%</span>
          </span>
        </template>
      </el-table-column>

      <el-table-column label="税收分类编码" show-overflow-tooltip>
        <template slot-scope="scope">
          <span v-if="!scope.row.isSave">
            {{
              scope.row.taxClassCode
                ? taxClassCodeList[scope.row.taxClassCode] && taxClassCodeList[scope.row.taxClassCode].label
                : '-'
            }}
          </span>
          <span v-if="scope.row.isSave">
            <el-select style="width: auto" v-model="scope.row.taxClassCode" :disabled="!scope.row.isOpenInvoice">
              <el-option v-for="{ label, value } in taxClassCodeList" :key="value" :label="label" :value="value" />
            </el-select>
          </span>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="120">
        <template slot-scope="scope">
          <el-button v-if="scope.row.isSave" size="small" type="text" @click="saveRow(scope.row)"> 保存 </el-button>
          <el-button v-if="!scope.row.isSave" size="small" type="text" @click="$emit('handleRow', scope.row, 'edit')"
            >编辑</el-button
          >
          <ElmPopover message="此操作将删除该项目, 是否继续?" @confirm="$emit('handleRow', scope.row, 'delete')" />
        </template>
      </el-table-column>
    </el-table>
    <div class="pagination" :class="{ hidden: showPagination }">
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :page-sizes="[10, 20, 30, 40]"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
      >
      </el-pagination>
    </div>
  </div>
</template>
<script>
  import { useDictionary } from '@/hooks/data/useDictsData.js';

  export default {
    name: 'editTable',
    props: {
      tableData: {
        type: Array,
        default: () => [],
      },
      total: {
        type: [String, Number],
        default: 1,
      },
      showPagination: {
        type: Boolean,
        default: false,
      },
    },
    data() {
      return {
        priceList: [],
        selectRows: [],
        taxClassCodeList: {},
      };
    },
    computed: {},
    async mounted() {
      this.priceList = await useDictionary('PFLTTP');
      const taxClassCodeList = await useDictionary('TAXCODE');
      Object.values(taxClassCodeList).forEach(({ label, value }) => {
        this.taxClassCodeList[value] = { value, label: `${label}(${value})` };
      });
    },
    methods: {
      // 当是否浮动和是否开票为否时，不传值
      changeFloat(flag, row) {
        if (!flag) {
          row.floatType = '';
          row.floatLowLimit = null;
          row.floatUpLimit = null;
        }
      },
      // 切换浮动方式，清空上限和下限
      changeFloatType(row) {
        row.floatUpLimit = '';
        row.floatLowLimit = '';
      },
      changeOpenInvoice(flag, row) {
        if (!flag) {
          row.taxRate = '';
          row.taxClassCode = '';
        }
      },

      saveRow(row) {
        // 判断税率和编码是否有空值
        if (row.isOpenInvoice) {
          if (!row.taxRate) {
            this.$message.warning('请输入税率');
            return;
          }
          if (!row.taxClassCode) {
            this.$message.warning('请输入税收分类编码');
            return;
          }
        }
        if (row.isFloat) {
          if (!row.floatType) {
            this.$message.warning('请选择浮动方式');
            return;
          }
          if (!row.floatLowLimit && row.floatLowLimit !== 0) {
            this.$message.warning('请输入下限');
            return;
          }
          if (!row.floatUpLimit && row.floatUpLimit !== 0) {
            this.$message.warning('请输入上限');
            return;
          }
          if (row.floatUpLimit < row.floatLowLimit) {
            this.$message.warning('上限不能小于下限');
            return;
          }
          if (
            row.minAmount &&
            Number(row.minAmount) !== 0 &&
            (row.minAmount < row.floatLowLimit || row.minAmount > row.floatUpLimit)
          ) {
            this.$message.warning(`最低价${row.minAmount}应大于下限且小于上限`);
            return;
          }
        }
        this.$emit('handleRow', row, 'save');
      },

      handleSelectionChange(row) {
        this.$emit('handleSelectionChange', row);
      },

      handleSizeChange(val) {
        // 设置每页多少条
        this.$emit('handleSizeChange', val);
      },
      handleCurrentChange(val) {
        // 跳转第几页
        this.$emit('handleCurrentChange', val);
      },

      floatLowLimitFn(row) {
        const percent = row.floatType === 'PERCENT' ? '%' : '';
        return row.floatLowLimit || `${row.floatLowLimit}` === '0' ? row.floatLowLimit + percent : '-';
      },
      floatUpLimitFn(row) {
        const percent = row.floatType === 'PERCENT' ? '%' : '';
        return row.floatUpLimit || `${row.floatUpLimit}` === '0' ? row.floatUpLimit + percent : '-';
      },
    },
  };
</script>
<style lang="scss" scoped>
  .pagination {
    margin-top: 20px;
    text-align: right;
  }
  .hidden {
    display: none;
  }
</style>
