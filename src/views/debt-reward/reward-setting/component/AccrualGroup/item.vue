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
        listTypeInfo: {},
        formData: {
          ref: null,
          data: this.itemData,
          rules: {},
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
      // 表单显示联动
      handleFields() {
        const item = this.formData.data;
        // 租户级 / 奖励类别是违约金 / 项目级存在项目，显示 收费类别
        this.$findItem(this.formData.fieldList, 'billTypeIdRange').show =
          this.dataForm.billType === '1' || item.clearType === '2' || (this.dataForm.billType === '2' && this.dataForm.projectId);
        // 奖励类别是本金，显示 计费月份
        this.$findItem(this.formData.fieldList, 'billMonthRange').show = item.clearType === '1';
        // 收费类别，根据奖励类别对应显示
        const _appendItems = this.$findItem(this.formData.fieldList, 'billTypeIdRange').appendItems;
        this.$findItem(_appendItems, 'penalInput').show = item.clearType === '2';
        this.$findItem(_appendItems, 'billTypeIdArr').show = item.clearType === '1';
        // 计费月份显示月份还是月份范围
        this.$findItem(this.formData.fieldList, 'billMonthRange').appendItems[0].show = item.billMonthRange !== 2;
        this.$findItem(this.formData.fieldList, 'billMonthRange').appendItems[1].show = item.billMonthRange === 2;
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
</style>

<style>
  .cascader-popper .el-cascader-panel {
    max-height: calc(100vh - 20px);
    overflow-y: auto;
  }
</style>
