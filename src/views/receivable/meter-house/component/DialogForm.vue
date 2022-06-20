<template>
  <el-dialog
    :title="dialogTitle"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="450px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      label-width="110px"
      @handleClick="handleClick"
      @handleEvent="handleEvent"
    />
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { RULES, FIELD_LIST, BTN_LIST, FIELD_BTN } from '../constant/fields.jsx';
  import { calProductAmount } from '../service/interactors';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      // const priorPeriodReading = (rule, value, callback) => {
      //   if (value > this.form.currentPeriodReading) {
      //     callback(new Error('上期读数要小于本期读数!'));
      //   } else {
      //     callback();
      //   }
      // };
      // const currentPeriodReading = (rule, value, callback) => {
      //   if (value < this.form.priorPeriodReading) {
      //     callback(new Error('本期读数要大于上期读数!'));
      //   } else {
      //     callback();
      //   }
      // };
      return {
        dialogVisible: true,
        listTypeInfo: {},
        form: {
          projectName: '',
          buildUnitName: '',
          roomNo: '',
          productName: '',
          priorPeriodReading: undefined,
          currentPeriodReading: undefined,
          amount: '',
          receivableAmount: undefined,
          currentPeriodUsage: '',
        },
        formData: {
          ref: null,
          rules: {
            ...RULES,
            // priorPeriodReading: [{ validator: priorPeriodReading, trigger: 'blur' }],
            // currentPeriodReading: [{ validator: currentPeriodReading, trigger: 'blur' }],
          },
          btnList: BTN_LIST,
          fieldList: [],
        },
      };
    },
    computed: {
      dialogTitle() {
        return '抄表读数修改';
      },
    },
    async created() {
      this.form = { ...this.form, ...this.updateRow };
      this.formData.fieldList =
        this.form.source !== 'import'
          ? [
              ...FIELD_LIST,
              {
                label: '金额',
                value: 'amount',
                type: 'input',
                el: {
                  disabled: true,
                },
              },
              {
                label: '应收金额',
                value: 'receivableAmount',
                type: 'inputNumber',
                el: {
                  precision: 2,
                  controls: false,
                  min: 0,
                  placeholder: '请输入应收金额',
                  disabled: true,
                },
              },
              FIELD_BTN,
            ]
          : [...FIELD_LIST, FIELD_BTN];
    },
    methods: {
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      async handleEvent(ev) {
        switch (ev) {
          case 'priorPeriodReading':
          case 'currentPeriodReading':
            // 计算金额
            this.form.amount = await calProductAmount(this.form);
            this.form.receivableAmount = this.form.amount;
            break;
          default:
            break;
        }
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            if (this.form.priorPeriodReading > this.form.currentPeriodReading) {
              return this.$message.error('本期读数要大于上期读数!');
            }
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                if (this.form.source === 'import') {
                  this.form.currentPeriodUsage = this.form.currentPeriodReading - this.form.priorPeriodReading;
                  this.$emit('save', this.form);
                } else {
                  await this.handleUpdate({
                    params: {
                      ...this.form,
                    },
                  });
                }
                this.$emit('input', false);
              }
            });
            break;
          case 'cancel':
            this.formData.ref.resetFields();
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
