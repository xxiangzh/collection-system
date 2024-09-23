<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="425px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      label-width="100px"
      @handleEvent="handleEvent"
    />
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')">提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import Api from '../service/api';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {
          adjustTypeList: [
            { label: '增加', value: 1 },
            { label: '减少', value: -1 },
          ],
        },
        form: {},
        formData: {
          ref: null,
          rules: {
            adjustAmount: [
              {
                validator: (rule, value, callback) => {
                  if (!value || value === 0) {
                    callback(new Error('调整金额需大于0'));
                  } else {
                    callback();
                  }
                },
                trigger: 'blur',
              },
            ],
            afterAmount: [
              {
                validator: (rule, value, callback) => {
                  if (this.Big(value).lt(0)) {
                    callback(new Error('调整后金额不能小于0'));
                  } else {
                    callback();
                  }
                },
              },
            ],
          },
          btnList: [],
          fieldList: [
            {
              label: '当前剩余未缴',
              value: 'surplusUnclearAmount',
              type: 'input',
              slot: 'append',
              slotName: '元',
              el: {
                disabled: true,
              },
            },
            {
              label: '所属月份',
              value: 'month',
              type: 'input',
              slot: 'append',
              slotName: '月',
              el: {
                disabled: true,
              },
            },
            {
              label: '调整金额',
              value: 'adjustType',
              type: 'select',
              list: 'adjustTypeList',
              event: 'adjustType',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: false,
                style: 'width: 90px',
              },
              appendItems: [
                {
                  label: '调整金额',
                  value: 'adjustAmount',
                  type: 'inputNumber',
                  event: 'adjustAmount',
                  el: {
                    precision: 2,
                    controls: false,
                    clearable: true,
                    min: 0,
                    style: 'width: 140px',
                  },
                },
              ],
            },
            {
              label: '调整后金额',
              value: 'afterAmount',
              type: 'input',
              slot: 'append',
              slotName: '元',
              el: {
                disabled: true,
              },
            },
          ],
        },
      };
    },
    computed: {
      dialogTitle() {
        return '调整未缴金额';
      },
    },
    watch: {},
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
        month: new Date(this.updateRow.sharingPeriod).getMonth() + 1,
        afterAmount: this.updateRow.surplusUnclearAmount,
        adjustAmount: undefined,
        adjustType: 1,
      };
    },
    methods: {
      handleEvent(ev) {
        switch (ev) {
          case 'adjustType':
          case 'adjustAmount':
            const { surplusUnclearAmount, adjustType, adjustAmount } = this.form;
            this.form.changeAmount = this.Big(adjustAmount || 0)
              .times(adjustType)
              .toNumber();
            this.form.afterAmount = this.Big(surplusUnclearAmount).plus(this.form.changeAmount).toNumber();
            break;
          default:
            break;
        }
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                const { id, changeAmount, surplusUnclearAmount } = this.form;
                await Api.omsApi({ id, changeAmount, surplusUnclearAmount }, 'adjustBail');
                this.$message.success('调整成功');
                this.$emit('refreshTable');
                this.handleClick('cancel');
              }
            });
            break;
          case 'cancel':
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
