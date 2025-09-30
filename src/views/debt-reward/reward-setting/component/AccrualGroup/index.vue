<template>
  <el-collapse v-model="activeNames">
    <el-collapse-item :name="getUniqueId(item)" v-for="(item, index) in list" :key="getUniqueId(item)">
      <template slot="title">
        <div v-if="!disabled && !disabledAddDelete">
          <el-button @click.stop="handleRemove(index)" v-if="list.length > 1">删除</el-button>
          <el-button @click.stop="handleAdd" v-if="list.length - 1 === index">添加</el-button>
        </div>
        <span style="margin-right: auto">{{ getTitle(index) }}</span>
      </template>
      <component
        :is="dataForm.bizType === 'CLEAR' ? 'Item' : 'groupItem'"
        ref="itemRef"
        :dataForm="dataForm"
        :itemData="item"
        :initListTypeInfo="allListTypeInfo"
        :disabled="disabled"
        :class="{ _error_1: item._error === 1 }"
      ></component>
    </el-collapse-item>
  </el-collapse>
</template>

<script>
  import Item from './item.vue';
  import groupItem from './groupItem.vue';

  export default {
    components: { Item, groupItem },
    props: {
      data: {
        type: Array,
        default: () => [],
      },
      disabled: {
        type: Boolean,
        default: false,
      },
      disabledAddDelete: {
        type: Boolean,
        default: false,
      },
      initListTypeInfo: {
        type: Object,
        default: () => ({}),
      },
      dataForm: {
        type: Object,
        default: () => ({}),
      },
    },
    data() {
      return {
        list: [],
        listTypeInfo: {
          clearTypeList: [
            { label: '本金', value: '1' },
            { label: '违约金', value: '2' },
            { label: '本金+违约金', value: '12' },
          ],
          rangeList: [
            { label: '早于', value: -1 },
            { label: '等于', value: 0 },
            { label: '晚于', value: 1 },
            { label: '范围于', value: 2 },
          ],
          amountRangeList: [
            { label: '小于', value: -1 },
            { label: '等于', value: 0 },
            { label: '大于', value: 1 },
            { label: '范围于', value: 2 },
          ],
        },
        activeNames: [],
      };
    },
    computed: {
      allListTypeInfo() {
        return {
          ...this.initListTypeInfo,
          ...this.listTypeInfo,
        };
      },
    },
    watch: {
      data: {
        handler() {
          if (this.list !== this.data) {
            this.list = this.data;
            this.list.forEach((item) => {
              const obj = this.newObj();
              Object.keys(obj).forEach((key) => {
                if (!Object.prototype.hasOwnProperty.call(item, key)) {
                  item[key] = obj[key];
                }
              });
              item.checkCode = this.getUniqueId(item);
            });
            if (!this.list.length) {
              this.handleAdd();
            } else {
              this.activeNames = this.list.map(this.getUniqueId);
            }
          }
        },
        immediate: true,
      },
    },
    methods: {
      getUniqueId(item) {
        return item.id || item._id;
      },
      handleAdd() {
        const item = this.newObj();
        this.list.push(item);
        this.activeNames.push(this.getUniqueId(item));
      },
      handleRemove(index) {
        this.list.splice(index, 1);
      },
      validate() {
        this.list.forEach((item) => {
          this.$set(item, '_error', 0);
        });
        return Promise.all([...this.$refs.itemRef.map((vm) => vm.formData.ref?.validate())]);
      },
      getTitle(index) {
        return `计提组${index + 1}`;
      },
      errorCheckCode(message) {
        const res = message?.split('code=')[1]?.split(',');
        if (res) {
          const indexs = [];
          this.activeNames = [];
          this.list.forEach((item, index) => {
            const code = this.getUniqueId(item);
            if (res.includes(`${code}`)) {
              this.activeNames.push(code);
              this.$set(item, '_error', 1);
              indexs.push(index);
            } else {
              this.$set(item, '_error', 0);
            }
          });
          if (indexs.length) {
            this.$nextTick(() => {
              this.$refs.itemRef?.[indexs[0]]?.$parent?.$el.scrollIntoView();
            });
            this.$message.error(`${indexs.map(this.getTitle).join('、')}配置交叉`);
          }
        } else {
          this.$message.error(message);
        }
      },
      newObj() {
        const _id = Date.now();
        return this.dataForm.bizType === 'CLEAR'
          ? {
              clearType: '1', // 奖励类别名称
              billMonthRange: -1, // 计费月份
              billMonth: null, // 月份
              billMonthArr: [], // 月份
              billTypeIdRange: 0, // 收费类别
              billTypeIdArr: [], // 收费类别
              penalInput: '违约金', // 违约金
              checkCode: _id,
              _id,
              cumulativeIntervalList: this.dataForm.calculateType === '2' ? [{}] : [],
            }
          : {
              clearType: '3', // 奖励类别名称
              billMonthRange: -1, // 订单日期
              orderDate: null, // 日期
              orderDateArr: [], // 日期
              orderAmountRange: -1, // 订单金额
              orderAmount: null, // 金额
              orderAmountArr: [], // 金额
              checkCode: _id,
              _id,
            };
      },
    },
  };
</script>

<style lang="scss" scoped>
  ::v-deep.el-collapse {
    .el-collapse-item__wrap {
      border-bottom: none;
    }
    .el-collapse-item__content {
      padding-bottom: 0;
    }
    .el-collapse-item__header {
      height: 60px;
      line-height: 60px;
      flex-direction: row-reverse;
      font-size: 14px;
      font-weight: 600;
      .el-collapse-item__arrow {
        margin-left: 0;
      }
    }
  }
  ._error_1 ::v-deep ._error_1_c .el-input__inner,
  ._error_1 ::v-deep ._error_1_c.el-input__inner {
    border-color: #f55021;
  }
</style>
