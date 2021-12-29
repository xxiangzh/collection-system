<template>
  <div>
    <el-table v-loading :data="tableData" max-height="550" border style="width: 100%" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="50"> </el-table-column>
      <el-table-column prop="projectName" label="物业项目" show-overflow-tooltip></el-table-column>

      <el-table-column label="是否浮动" width="90">
        <template slot-scope="scope">
          <span v-show="!scope.row.isSave">
            {{ scope.row.isFloat ? '是' : '否' }}
          </span>
          <span v-show="scope.row.isSave">
            <el-select v-model="scope.row.isFloat" placeholder="请选择" @change="(e) => changeFloat(e, scope.row)">
              <el-option label="是" :value="true"> </el-option>
              <el-option label="否" :value="false"> </el-option>
            </el-select>
          </span>
        </template>
      </el-table-column>

      <el-table-column label="浮动方式" width="120">
        <template slot-scope="scope">
          <span v-show="!scope.row.isSave">
            {{ scope.row.floatTypeText ? scope.row.floatTypeText : '-' }}
          </span>
          <span v-show="scope.row.isSave">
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
          <span v-show="!scope.row.isSave">
            {{ floatLowLimitFn(scope.row) }}
          </span>
          <span v-show="scope.row.isSave">
            <div class="adjust-form-item__unit">
              <el-input-number
                v-model="scope.row.floatLowLimit"
                :controls="false"
                :precision="2"
                :max="9999999999"
                :disabled="!scope.row.isFloat"
                style="width: 100px"
                placeholder="请输入数值"
              >
              </el-input-number>
              <span v-show="scope.row.floatType === 'PERCENT'">%</span>
            </div>
          </span>
        </template>
      </el-table-column>

      <el-table-column label="浮动上限数值" width="140">
        <template slot-scope="scope">
          <span v-show="!scope.row.isSave">
            {{ floatUpLimitFn(scope.row) }}
          </span>
          <span v-show="scope.row.isSave">
            <div class="adjust-form-item__unit">
              <el-input-number
                v-model="scope.row.floatUpLimit"
                :controls="false"
                :precision="2"
                :max="9999999999"
                :disabled="!scope.row.isFloat"
                style="width: 100px"
                placeholder="请输入数值"
              >
              </el-input-number>
              <span v-show="scope.row.floatType === 'PERCENT'">%</span>
            </div>
          </span>
        </template>
      </el-table-column>

      <el-table-column label="是否开票" width="90">
        <template slot-scope="scope">
          <span v-show="!scope.row.isSave">
            {{ scope.row.isOpenInvoice ? '是' : '否' }}
          </span>
          <span v-show="scope.row.isSave">
            <el-select v-model="scope.row.isOpenInvoice" placeholder="请选择" @change="(e) => changeOpenInvoice(e, scope.row)">
              <el-option label="是" :value="true"> </el-option>
              <el-option label="否" :value="false"> </el-option>
            </el-select>
          </span>
        </template>
      </el-table-column>

      <el-table-column label="税率" width="120">
        <template slot-scope="scope">
          <span v-show="!scope.row.isSave">
            {{ scope.row.taxRate ? scope.row.taxRate + '%' : '-' }}
          </span>
          <span v-show="scope.row.isSave">
            <!-- <el-input v-model="scope.row.taxRate" :disabled="!scope.row.isOpenInvoice"></el-input> -->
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

      <el-table-column label="税收分类编码">
        <template slot-scope="scope">
          <span v-show="!scope.row.isSave">
            {{ scope.row.taxClassCode ? scope.row.taxClassCode : '-' }}
          </span>
          <span v-show="scope.row.isSave">
            <el-input v-model="scope.row.taxClassCode" :disabled="!scope.row.isOpenInvoice"></el-input>
          </span>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="120">
        <template slot-scope="scope">
          <el-button v-show="scope.row.isSave" size="small" type="text" @click="saveRow(scope.row)"> 保存 </el-button>
          <el-button v-show="!scope.row.isSave" size="small" type="text" @click="$emit('handleRow', scope.row, 'edit')"
            >编辑</el-button
          >
          <ElmPopover message="此操作将删除该项目, 是否继续?" @confirm="$emit('handleRow', scope.row, 'delete')" />
        </template>
      </el-table-column>
    </el-table>
    <elm-pagination
      :total="total"
      :query="listQuery"
      v-on="$listeners"
      :hidden="showPagination"
      style="padding-top: 15px"
      :defaultQuery="queryParams"
      @pagination="getListData"
    ></elm-pagination>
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
        type: Number,
        default: 0,
      },
      listQuery: {
        type: Object,
        default: () => ({}),
      },
      queryParams: {
        type: Object,
        default: () => ({}),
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
      };
    },
    computed: {},
    async mounted() {
      this.priceList = await useDictionary('PFLTTP');
      console.log(this.priceList, 'this.priceList');
    },
    methods: {
      // 当是否浮动和是否开票为否时，不传值
      changeFloat(flag, row) {
        if (!flag) {
          row.floatType = '';
          row.floatLowLimit = '';
          row.floatUpLimit = '';
        }
      },
      // 切换浮动方式，清空上限和下限
      changeFloatType(row) {
        row.floatUpLimit = '';
        row.floatLowLimit = '';
      },
      changeOpenInvoice(flag, row) {
        if (!flag) {
          row.floatType = '';
          row.taxRate = '';
          row.taxClassCode = '';
        }
      },

      saveRow(row) {
        // 判断税率和编码是否有空值
        if (row.isOpenInvoice) {
          if (!row.taxRate) {
            this.$message.error('请输入税率');
            return;
          }
          if (!row.taxClassCode) {
            this.$message.error('请输入税收分类编码');
            return;
          }
        }
        if (row.isFloat) {
          if (!row.floatType) {
            this.$message.error('请选择浮动方式');
            return;
          }
          if (!row.floatLowLimit && row.floatLowLimit !== 0) {
            this.$message.error('请输入下限');
            return;
          }
          if (!row.floatUpLimit && row.floatUpLimit !== 0) {
            this.$message.error('请输入上限');
            return;
          }
          if (row.floatUpLimit < row.floatLowLimit) {
            this.$message.error('上限不能小于下限');
            return;
          }
        }
        this.$emit('handleRow', row, 'save');
      },

      handleSelectionChange(row) {
        this.$emit('handleSelectionChange', row);
      },

      getListData(value) {
        console.log(value, 'value');
        this.$emit('update:listQuery', { ...this.listQuery, ...value }).$emit('pageChange');
      },

      floatLowLimitFn(row) {
        const percent = row.floatType === 'PERCENT' ? '%' : '';
        return row.floatLowLimit ? row.floatLowLimit + percent : '-';
      },
      floatUpLimitFn(row) {
        const percent = row.floatType === 'PERCENT' ? '%' : '';
        return row.floatUpLimit ? row.floatUpLimit + percent : '-';
      },
    },
  };
</script>
