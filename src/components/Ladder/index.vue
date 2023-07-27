<template>
  <div class="ladder-main" :class="{ 'ladder-disabled': disabled }">
    <div class="ladder-tip"><span>*</span>{{ note.headerText }}</div>
    <div class="ladder-content">
      <el-form :model="form" ref="ladder" label-width="0px" class="ladder" :disabled="disabled">
        <div class="ladder-item" v-for="(item, index) in data" :key="index">
          <!-- 起始 -->
          <div class="ladder-item-num first" v-if="index === 0">0</div>
          <!-- 表单 -->
          <el-form-item v-else :prop="`data.${index}.start`" class="ladder-item-num" :rules="rules.start">
            {{ note.splitText
            }}<el-input-number
              v-model="item.start"
              :style="{ width: copyData[index].startWidth }"
              :controls="false"
              @blur="handleBlur(index, 'start')"
          /></el-form-item>
          <el-form-item :prop="`data.${index}.price`" class="ladder-item-input" :rules="rules.price">
            单价{{ index + 1
            }}<el-input-number
              v-model="item.price"
              :style="{ width: copyData[index].priceWidth }"
              :controls="false"
              @blur="handleBlur(index, 'price')"
            />
          </el-form-item>
          <!-- 按钮 -->
          <div class="node node-minus" v-if="index !== 0 && data.length - 1 === index" @click="handleMinus(index)"
            ><i class="el-icon-minus"></i
          ></div>
          <div class="node" v-else></div>
          <div class="node node-plus" v-if="data.length - 1 === index" @click="handleAdd"><i class="el-icon-plus"></i></div>
        </div>
      </el-form>
    </div>
  </div>
</template>
<script>
  import { deepClone } from '@/utils/util';

  export default {
    name: 'Ladder',
    props: {
      value: {
        type: Array,
        default: () => [],
      },
      disabled: {
        type: Boolean,
        default: false,
      },
      note: {
        type: Object,
        default: () => {
          return {
            headerText: '区间用量包含下限用量不包含上限用量',
            splitText: '阶梯用量',
          };
        },
      },
    },
    data() {
      return {
        data: [{ start: 0, price: undefined }],
        rules: {
          start: [
            {
              validator: (_, value, callback) => {
                const indexLast = _.field.split('.')[1] / 1 - 1;
                // const indexNext = _.field.split('.')[1] / 1 + 1;
                if (!value) {
                  callback('此处不能为空');
                }
                if (value <= 0) {
                  callback('所填单价必填大于0');
                }
                if (value / 1 <= this.data[indexLast].start / 1) {
                  callback('应大于上一个用量');
                }
                // if (this.data[indexNext]?.start && value / 1 >= this.data[indexNext]?.start / 1) {
                //   callback('应小于下一个用量');
                // }
                callback();
              },
            },
          ],
          price: [
            { required: true, message: '此处不能为空', trigger: 'blur' },
            {
              validator: (_, value, callback) => {
                const indexLast = _.field.split('.')[1] / 1 - 1;
                // const indexNext = _.field.split('.')[1] / 1 + 1;
                if (value <= 0) {
                  callback('所填单价必填大于0');
                }
                if (indexLast >= 0 && value <= this.data[indexLast].price / 1) {
                  callback('应大于上一个单价');
                }
                // if (this.data[indexNext]?.price && value / 1 >= this.data[indexNext]?.price / 1) {
                //   callback('应小于下一个单价');
                // }
                callback();
              },
            },
          ],
        },
      };
    },
    computed: {
      form() {
        return { data: this.data };
      },
      copyData() {
        return deepClone(this.data).map((item) => {
          return {
            ...item,
            startWidth: `${item.start ? `${item.start}`.length * 12 : 50}px`,
            priceWidth: `${item.price ? `${item.price}`.length * 12 : 50}px`,
          };
        });
      },
    },
    watch: {
      value: {
        handler(val) {
          if (val && val.length) {
            this.data = val;
          }
        },
        deep: true,
        immediate: true,
      },
      data: {
        handler(val) {
          this.$emit('input', val);
        },
        deep: true,
      },
    },
    methods: {
      async handleAdd() {
        if (this.disabled) return false;
        await this.$refs.ladder.validate();
        this.data.push({ start: '', price: '' });
      },
      handleMinus(index) {
        if (this.disabled) return false;
        this.data.splice(index, 1);
        this.handleBlur();
      },
      handleBlur(index = '', field = '') {
        // 处理小数点后最多保留10位
        if (`${index}` && `${field}`) {
          const curValueArr = `${this.data[index][field]}`.split('.');
          if (curValueArr[1]?.length > 10) {
            this.$nextTick(() => {
              this.data[index][field] = Number(`${curValueArr[0]}.${curValueArr[1].substring(0, 10)}`);
            });
          }
        }
        this.$nextTick(() => {
          this.prices = this.data.map((i) => i.price).join(',');
          // 【0-用量1】单价1 ， 【用量1-用量2】单价2 ，【用量2-X】单价3
          this.$emit('getPrices', this.prices);
        });
      },
      async validate() {
        return new Promise(async (resolve, reject) => {
          try {
            await this.$refs.ladder.validate();
            resolve(true);
          } catch (error) {
            reject(error);
          }
        });
      },
      resetFields() {
        this.$refs.ladder.resetFields();
      },
    },
  };
</script>

<style lang="scss">
  .ladder-main {
    background: #f6f6f6;
    border-radius: 2px;
    padding: 10px;
    .ladder-tip {
      font-size: 12px;
      color: #5d5f64;
      margin-left: 20px;
      span {
        color: #ff0909;
      }
    }
    .ladder-content {
      display: flex;
      overflow-x: auto;
      padding: 27px 0;
    }
  }

  .ladder {
    display: flex;
    align-items: center;
    justify-content: start;
    margin-top: 53px;
    margin-left: 36px;
    color: $--color-text-primary;

    &-disabled {
      cursor: not-allowed;
      opacity: 0.8;
    }

    &-item {
      display: flex;
      justify-content: center;
      width: 170px;
      height: 53px;
      position: relative;
      border-top: 5px solid #e4e7ee;
      border-left: 1px solid #dddddd;
      .el-input-number--small {
        width: auto;
      }
      &-num {
        display: flex;
        align-items: center;
        justify-content: start;
        height: 36px;
        padding: 6px;
        position: absolute;
        top: -59px;
        left: -56px;
        background: #ffffff;
        box-shadow: 0px 1px 4px 0px rgba(188, 188, 188, 0.5);
        &.first {
          width: 34px;
          left: -17px;
          justify-content: center;
        }
        .el-input--small {
          width: 88%;
          margin-left: 6px;
          .el-input__inner {
            height: 24px;
            padding: 0;
            text-align: center !important;
          }
        }
        .el-form-item__error {
          color: #f55023;
          font-size: 12px;
          line-height: 1;
          position: absolute;
          top: 112%;
          left: 63px;
          width: max-content;
          padding: 5px;
          background: #ffeaea;
          border: 1px solid #fbd7d7;
        }
        &:after {
          display: block;
          content: '';
          width: 0px;
          height: 0px;
          border: 5px solid transparent;
          border-top: 5px solid #fff;
          position: absolute;
          bottom: -10px;
          left: 50%;
          margin-left: -5px;
          filter: drop-shadow(1px 1px 1px rgba(188, 188, 188, 0.5));
        }
      }
      &-input {
        display: flex;
        align-items: center;
        justify-content: start;
        height: 36px;
        padding: 6px;
        margin-top: 8px;
        background: #ffffff;
        box-shadow: 0px -1px 4px 0px rgba(188, 188, 188, 0.5);
        .el-input--small {
          width: 88%;
          margin-left: 6px;
          .el-input__inner {
            height: 24px;
            padding: 0;
            text-align: center !important;
          }
        }
        .el-form-item__error {
          color: #f55023;
          font-size: 12px;
          line-height: 1;
          position: absolute;
          top: 112%;
          left: 43px;
          width: max-content;
          padding: 5px;
          background: #ffeaea;
          border: 1px solid #fbd7d7;
        }
        &:after {
          display: block;
          content: '';
          width: 0px;
          height: 0px;
          border: 5px solid transparent;
          border-bottom: 5px solid #fff;
          position: absolute;
          top: -2px;
          left: 50%;
          margin-left: -5px;
          filter: drop-shadow(2px 0px 2px rgba(188, 188, 188, 0.5));
        }
      }
      .node {
        position: absolute;
        left: -6px;
        top: -9px;
        width: 12px;
        height: 12px;
        border-radius: 100px;
        background: #2d73da;
        text-align: center;
        line-height: 12px;
        color: #fff;
        font-size: 8px;
      }
      .node-minus {
        left: -9px;
        top: -13px;
        width: 18px;
        height: 18px;
        line-height: 17px;
      }
      .node-plus {
        left: auto;
        right: -9px;
        top: -13px;
        width: 18px;
        height: 18px;
        line-height: 17px;
      }
    }
    .el-input-number--small {
      min-width: 50px;
      max-width: 95px;
    }
  }
</style>
