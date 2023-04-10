<template>
  <ul>
    <li v-for="(item, index) in currentList" :key="index" class="estate_item">
      <div class="li_left" :title="item.productName.length > 6 ? item.productName : ''">
        <el-checkbox v-model="item.isChecked" @change="checkChange">{{ item.productName }}</el-checkbox>
      </div>
      <div class="li_right">
        <div class="li_right_left">
          <el-input disabled v-model="item.valStr"></el-input>
        </div>
        <div class="li_right_right">
          <div class="amount_label">
            <span>*</span>
            <span>抵扣金额</span>
          </div>
          <el-input-number
            v-model="item.deductAmount"
            v-inputLimit="{ limit: 2, type: '+' }"
            :precision="2"
            :controls="false"
            @blur="handleBlur"
          ></el-input-number>
        </div>
      </div>
    </li>
  </ul>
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
        this.$emit('updateEstate', this.currentList);
      },
      checkChange() {
        this.$emit('updateEstate', this.currentList);
      },
    },
  };
</script>

<style lang="scss" scoped>
  .estate_item {
    display: flex;
    margin-bottom: 14px;
    ::v-deep.el-input.el-input--small {
      width: 220px;
    }
    .li_left {
      display: flex;
      justify-content: flex-end;
      flex: 0 0 140px;
      padding-right: 12px;
      overflow: hidden;
      box-sizing: border-box;
      ::v-deep.el-checkbox {
        flex: 1;
        display: flex;
        justify-content: flex-end;
        align-items: center;
        .el-checkbox__input {
          flex: 0 0 16px;
        }
      }
      ::v-deep.el-checkbox__label {
        max-width: 110px;
        padding-left: 5px;
        text-overflow: ellipsis; /* 将文本溢出显示... */
        overflow: hidden; /* 超出隐藏 */
        white-space: nowrap; /* 强制一行显示 */
      }
    }
    .li_right {
      width: 100%;
      display: flex;
      // justify-content: space-between;
      .li_right_right {
        display: flex;
        margin-left: 20px;
        .amount_label {
          display: flex;
          align-items: center;
          > span:first-child {
            color: #f56c6c;
            margin-right: 4px;
          }
          > span:last-child {
            margin-right: 12px;
          }
        }
      }
    }
  }
</style>
