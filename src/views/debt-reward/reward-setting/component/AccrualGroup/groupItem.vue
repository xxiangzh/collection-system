<template>
  <elm-form
    className="dialog-form"
    :ref-obj.sync="formData.ref"
    :data="formData.data"
    :field-list="formData.fieldList"
    :rules="formData.rules"
    :list-type-info="allListTypeInfo"
    label-width="125px"
    @handleEvent="handleEvent"
    :disabled="disabled"
  >
    <template v-slot:form-conditionLine>
      <div class="conditionLine">条件字段</div>
    </template>
    <template v-slot:form-orderAmountArr>
      <div style="display: flex; justify-content: space-between; width: 240px" class="_error_1_c">
        <el-input v-model="formData.data.orderAmountArr[0]" v-inputLimit="{ limit: 2, type: '+', min: 0 }"></el-input>
        <span class="ml-5 mr-5">-</span>
        <el-input v-model="formData.data.orderAmountArr[1]" v-inputLimit="{ limit: 2, type: '+', min: 0 }"></el-input>
      </div>
    </template>
  </elm-form>
</template>

<script>
  export default {
    props: {
      itemData: {
        type: Object,
        default: () => ({}),
      },
      disabled: {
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
        listTypeInfo: {
          clearTypeList: [{ label: '订单金额', value: '3' }],
        },
        formData: {
          ref: null,
          data: this.itemData,
          rules: {
            orderAmountArr: [
              {
                validator: (rule, value, callback) => {
                  const {
                    orderAmountArr: [orderAmount0, orderAmount1],
                  } = this.formData.data;
                  if ([orderAmount0, orderAmount1].some((item) => item == null || item === '')) {
                    callback(new Error('请输入金额'));
                  } else if (this.Big(orderAmount0).gt(orderAmount1)) {
                    callback(new Error('请输入正确的金额范围'));
                  } else {
                    callback();
                  }
                },
                trigger: 'blur',
              },
            ],
          },
          fieldList: [
            {
              label: '奖励类别名称',
              value: 'clearType',
              event: 'clearType',
              type: 'select',
              list: 'clearTypeList',
              required: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                style: 'width: 380px',
                disabled: true,
              },
            },
            {
              label: '计提点',
              value: 'rewardRate',
              type: 'input',
              slot: 'append',
              slotName: '%',
              required: true,
              'v-inputLimit': { limit: 2, type: '+', min: 0, max: 100 },
              el: {
                clearable: true,
                style: 'width: 380px',
              },
            },
            {
              label: '',
              value: 'conditionLine',
              type: 'slotChunk',
            },
            {
              label: '订单日期',
              value: 'billMonthRange',
              event: 'billMonthRange',
              type: 'select',
              list: 'rangeList',
              required: true,
              show: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                style: 'width: 100px',
              },
              appendItems: [
                {
                  label: '订单日期',
                  value: 'orderDate',
                  type: 'date',
                  required: true,
                  show: true,
                  el: {
                    type: 'date',
                    clearable: false,
                    format: 'yyyy-MM-dd',
                    'value-format': 'yyyy-MM-dd',
                    class: '_error_1_c',
                  },
                },
                {
                  label: '订单日期',
                  value: 'orderDateArr',
                  type: 'date',
                  required: true,
                  show: false,
                  el: {
                    type: 'daterange',
                    clearable: false,
                    format: 'yyyy-MM-dd',
                    'value-format': 'yyyy-MM-dd',
                    class: '_error_1_c',
                  },
                },
              ],
            },
            {
              label: '订单金额',
              value: 'orderAmountRange',
              event: 'orderAmountRange',
              type: 'select',
              list: 'amountRangeList',
              required: true,
              show: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                style: 'width: 100px',
              },
              appendItems: [
                {
                  label: '金额',
                  value: 'orderAmount',
                  type: 'input',
                  required: true,
                  show: true,
                  'v-inputLimit': { limit: 2, type: '+', min: 0 },
                  el: {
                    clearable: false,
                    class: '_error_1_c',
                  },
                },
                {
                  label: '金额',
                  value: 'orderAmountArr',
                  type: 'slot',
                  show: false,
                },
              ],
            },
          ],
        },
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
    watch: {},
    created() {
      this.handleFields();
    },
    methods: {
      // 表单显示联动
      handleFields() {
        const item = this.formData.data;
        // 订单日期显示日期还是日期范围
        this.$findItem(this.formData.fieldList, 'billMonthRange').appendItems[0].show = item.billMonthRange !== 2;
        this.$findItem(this.formData.fieldList, 'billMonthRange').appendItems[1].show = item.billMonthRange === 2;
        // 订单金额显示金额还是金额范围
        this.$findItem(this.formData.fieldList, 'orderAmountRange').appendItems[0].show = item.orderAmountRange !== 2;
        this.$findItem(this.formData.fieldList, 'orderAmountRange').appendItems[1].show = item.orderAmountRange === 2;
      },
      async handleEvent(ev, val) {
        switch (ev) {
          case 'billMonthRange':
            if (val !== 2) {
              this.formData.data.billMonthArr = [];
            } else {
              this.formData.data.billMonth = null;
            }
            break;
          case 'orderAmountRange':
            if (val !== 2) {
              this.formData.data.orderAmountArr = [];
            } else {
              this.formData.data.orderAmount = null;
            }
            break;
          default:
            break;
        }
        this.handleFields();
      },
    },
  };
</script>

<style lang="scss" scoped>
  .conditionLine {
    color: $--color-text-primary;
    font-size: 12px;
    font-weight: bold;
    padding: 3px 10px;
    background: #f1f1f1;
    box-shadow: 0px 1px 0px 0px #eeeeee;
    margin: 0 15px 24px 15px;
  }
  .dialog-form {
    background: #fafafa;
    padding: 12px 0 15px 0;
  }
  ::v-deep.elm-form > .el-form-item--small.el-form-item:not(:nth-last-child(1)) {
    margin-bottom: 18px;
  }
</style>
