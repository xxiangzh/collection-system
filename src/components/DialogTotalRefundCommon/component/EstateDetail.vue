<template>
  <el-form class="estate-detail">
    <el-row v-for="(item, index) in currentList" :key="index">
      <el-col :span="8">
        <el-form-item label-width="95px">
          <template slot="label">
            <el-checkbox
              v-model="item.isChecked"
              @change="checkChange"
              :title="item.productName.length > 5 ? item.productName : ''"
              >{{ item.productName }}</el-checkbox
            >
          </template>
          <el-input disabled v-model="item.valStr"></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="转入金额" label-width="90px" required>
          <el-input-number
            v-model="item.deductAmount"
            v-inputLimit="{ limit: 2, type: '+' }"
            :precision="2"
            :controls="false"
            @blur="handleBlur"
            placeholder="请输入转入金额"
          ></el-input-number>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="预收金额" label-width="90px">
          <el-input :value="item.advanceAmount == null ? '-' : item.advanceAmount" disabled></el-input>
        </el-form-item>
      </el-col>
    </el-row>
  </el-form>
</template>

<script>
  export default {
    props: {
      productArrears: {
        type: Array,
        default: () => [],
      },
    },
    computed: {
      currentList() {
        const result = [];
        this.productArrears.forEach((item) => {
          this.$set(item, 'isChecked', false);
          this.$set(item, 'remark', '');
          this.$set(item, 'deductAmount', undefined);
          this.$set(item, 'valStr', `欠费金额:${item.arrearsAmount}`);
          this.$set(item, 'advanceAmount', undefined);
          result.push(item);
        });
        return result;
      },
    },
    data() {
      return {
        leftWidth: 0,
      };
    },
    methods: {
      handleBlur() {
        this.currentList.forEach((item) => {
          item.advanceAmount = this.calcAdvanceAmount(item);
        });
        this.$emit('updateEstate', this.currentList);
      },
      checkChange() {
        this.$emit('updateEstate', this.currentList);
      },
      calcAdvanceAmount({ arrearsAmount, deductAmount }) {
        const res = this.Big(deductAmount).minus(arrearsAmount);
        return res.gt(0) ? res.toFixed(2) : undefined;
      },
    },
  };
</script>

<style lang="scss" scoped>
  .estate-detail ::v-deep.el-input-number,
  .estate-detail ::v-deep.el-input.el-input--small {
    width: 220px;
  }
  .estate-detail ::v-deep.el-checkbox .el-checkbox__label {
    max-width: 81px;
    padding-left: 5px;
    text-overflow: ellipsis; /* 将文本溢出显示... */
    overflow: hidden; /* 超出隐藏 */
    white-space: nowrap; /* 强制一行显示 */
    vertical-align: middle;
  }
</style>
