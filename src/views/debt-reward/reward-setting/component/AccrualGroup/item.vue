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
    <template v-slot:form-cumulativeIntervalList>
      <add-minus
        :value="formData.data.cumulativeIntervalList"
        :class-name="`cumulative-interval-area ${disabled ? 'disabled' : ''}`"
        :btnStyleObj="btnStyleObj"
        @add="handleAdd"
        @remove="handleRemove"
        :alignItems="'flex-end'"
      >
        <template v-slot="{ row, index }">
          <div>
            <el-form-item
              class="el-form-item el-form-item--small"
              label="回款累计金额区间"
              :prop="`cumulativeIntervalList.${index}`"
              :rules="formData.rules.cumulativeInterval"
              label-width="154px"
            >
              <div style="display: flex; column-gap: 10px">
                <el-input
                  type="text"
                  v-inputLimit="{ limit: 2, type: '+', min: 0 }"
                  clearable
                  v-model="row.start"
                  placeholder=""
                  style="width: 110px"
                >
                </el-input>
                <span>至</span>
                <el-input
                  type="text"
                  v-inputLimit="{ limit: 2, type: '+', min: 0 }"
                  clearable
                  v-model="row.end"
                  placeholder=""
                  style="width: 164px"
                >
                  <template slot="append">元</template>
                </el-input>
              </div>
            </el-form-item>
            <el-form-item
              class="el-form-item el-form-item--small"
              label="计提点"
              :prop="`cumulativeIntervalList.${index}.rewardRate`"
              :rules="formData.rules.rewardRate"
              label-width="154px"
            >
              <el-input
                type="text"
                v-inputLimit="{ limit: 2, type: '+', max: 100, min: 0 }"
                clearable
                v-model="row.rewardRate"
                placeholder="请输入计提点"
                style="width: 308px"
              >
                <template slot="append">%</template>
              </el-input>
            </el-form-item>
          </div>
        </template>
      </add-minus>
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
        btnStyleObj: {
          'margin-left': '5px',
          'margin-bottom': '5px',
        },
        listTypeInfo: {},
        formData: {
          ref: null,
          data: this.itemData,
          rules: {
            rewardRate: { required: true, message: '请输入计提点', trigger: 'change' },
            cumulativeInterval: {
              required: true,
              trigger: 'change',
              validator: (rule, value, callback) => {
                const { start, end } = value;
                if (start == null || start === '' || end == null || end === '') {
                  callback('请输入回款累计金额区间');
                } else if (this.Big(start).gt(end)) {
                  callback('区间起始金额不能大于结束金额');
                } else {
                  callback();
                }
              },
            },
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
              },
            },
            {
              label: '欠款回收比例',
              value: 'clearRate',
              type: 'input',
              slot: 'append',
              slotName: '%',
              required: true,
              show: true,
              'v-inputLimit': { limit: 2, type: '+', min: 0, max: 100 },
              el: {
                clearable: true,
                style: 'width: 380px',
                placeholder: '收回欠款未满足设置比例时，将不会发放清欠奖金',
              },
            },
            {
              label: '计提点',
              value: 'rewardRate',
              type: 'input',
              slot: 'append',
              slotName: '%',
              required: true,
              show: true,
              'v-inputLimit': { limit: 2, type: '+', min: 0, max: 100 },
              el: {
                clearable: true,
                style: 'width: 380px',
              },
            },
            {
              label: '',
              value: 'cumulativeIntervalList',
              type: 'slot',
              className: 'no_label',
              show: false,
            },
            {
              label: '',
              value: 'conditionLine',
              type: 'slotChunk',
            },
            {
              label: '计费月份',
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
                  label: '月份',
                  value: 'billMonth',
                  type: 'date',
                  required: true,
                  show: true,
                  el: {
                    type: 'month',
                    clearable: false,
                    format: 'yyyy-MM',
                    'value-format': 'yyyy-MM',
                    class: '_error_1_c',
                  },
                },
                {
                  label: '月份',
                  value: 'billMonthArr',
                  type: 'date',
                  required: true,
                  show: false,
                  el: {
                    type: 'monthrange',
                    clearable: false,
                    format: 'yyyy-MM',
                    'value-format': 'yyyy-MM',
                    class: '_error_1_c',
                  },
                },
              ],
            },
            {
              label: '收费类别',
              value: 'billTypeIdRange',
              type: 'select',
              list: 'rangeList',
              show: true,
              required: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                style: 'width: 100px',
                disabled: true,
              },
              appendItems: [
                {
                  label: '收费类别',
                  value: 'billTypeIdArr',
                  type: 'cascader',
                  list: 'productSelectList',
                  required: true,
                  el: {
                    props: {
                      multiple: true,
                      children: 'products',
                      label: 'name',
                      value: 'id',
                      emitPath: false,
                    },
                    popperClass: 'cascader-popper',
                  },
                },
                {
                  label: '违约金',
                  value: 'penalInput',
                  type: 'input',
                  show: false,
                  required: true,
                  el: {
                    clearable: true,
                    disabled: true,
                  },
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
    watch: {
      'dataForm.billType': function () {
        this.handleFields();
      },
      'dataForm.projectId': function () {
        this.handleFields();
      },
    },
    created() {
      this.handleFields();
    },
    methods: {
      handleAdd() {
        this.formData.data.cumulativeIntervalList.push({});
      },
      handleRemove(index) {
        this.formData.data.cumulativeIntervalList.splice(index, 1);
      },
      // 表单显示联动
      handleFields() {
        const item = this.formData.data;
        // 租户级 / 奖励类别是违约金 / 项目级存在项目，显示 收费类别
        this.$findItem(this.formData.fieldList, 'billTypeIdRange').show =
          this.dataForm.billType === '1' || item.clearType === '2' || (this.dataForm.billType === '2' && this.dataForm.projectId);
        // 奖励类别是本金，显示 计费月份
        this.$findItem(this.formData.fieldList, 'billMonthRange').show = item.clearType === '1' || item.clearType === '12';
        // 收费类别，根据奖励类别对应显示
        const _appendItems = this.$findItem(this.formData.fieldList, 'billTypeIdRange').appendItems;
        this.$findItem(_appendItems, 'penalInput').show = item.clearType === '2';
        this.$findItem(_appendItems, 'billTypeIdArr').show = item.clearType === '1' || item.clearType === '12';
        // 计费月份显示月份还是月份范围
        this.$findItem(this.formData.fieldList, 'billMonthRange').appendItems[0].show = item.billMonthRange !== 2;
        this.$findItem(this.formData.fieldList, 'billMonthRange').appendItems[1].show = item.billMonthRange === 2;
        // 按欠款回收比例计算 显示
        this.$findItem(this.formData.fieldList, 'clearRate').show = this.dataForm.calculateType !== '2';
        this.$findItem(this.formData.fieldList, 'rewardRate').show = this.dataForm.calculateType !== '2';
        // 按回款累计阶梯计算 显示
        this.$findItem(this.formData.fieldList, 'cumulativeIntervalList').show = this.dataForm.calculateType === '2';
      },
      async handleEvent(ev, val) {
        switch (ev) {
          case 'clearType':
            this.formData.data.billMonthRange = -1;
            this.formData.data.billMonth = null;
            this.formData.data.billMonthArr = [];
            this.formData.data.billTypeIdArr = [];
            break;
          case 'billMonthRange':
            if (val !== 2) {
              this.formData.data.billMonthArr = [];
            } else {
              this.formData.data.billMonth = null;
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
  ::v-deep .el-input-group .el-input__inner {
    padding-right: 20px;
  }

  ::v-deep {
    .no_label > .el-form-item__content {
      margin-left: 0 !important;
    }
    .add-minus--item .el-form-item {
      margin-bottom: 18px;
    }
    .el-form-item--small.el-form-item:last-child {
      margin-bottom: 0;
    }
    .cumulative-interval-area.disabled .icons {
      display: none;
    }
  }
</style>

<style>
  .cascader-popper .el-cascader-panel {
    max-height: calc(100vh - 20px);
    overflow-y: auto;
  }
</style>
