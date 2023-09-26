<template>
  <el-dialog
    :title="dialogTitle"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="442px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      label-width="122px"
      @handleClick="handleClick"
      @handleEvent="handleEvent"
    />
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { RULES, FIELD_LIST, BTN_LIST } from '../constant/fields.jsx';
  import { calProductAmount, updateReceivable } from '../service/interactors';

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
          buildingName: '',
          roomNo: '',
          productName: '',
          priorPeriodReading: undefined,
          currentPeriodReading: undefined,
          receivableAmount: undefined,
          currentPeriodUsage: '',
          amount: '',
        },
        formData: {
          ref: null,
          rules: {
            ...RULES,
            // currentPeriodReading: [{ validator: currentPeriodReading, trigger: 'blur' }],
          },
          btnList: BTN_LIST,
          fieldList: FIELD_LIST,
        },
      };
    },
    computed: {
      dialogTitle() {
        return this.updateRow.type === 'editReading' ? '修改上期读数' : '抄表读数修改';
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
        receivableAmount:
          this.updateRow.receivableAmount || this.updateRow.receivableAmount === 0 ? this.updateRow.receivableAmount : undefined,
        chargeObjectType: this.updateRow.spaceType,
        chargeObjectId: this.updateRow.spaceId,
      };
      this.$findItem(this.formData.fieldList, 'priorPeriodReading').el.disabled =
        this.updateRow.readingStatus === 2 || this.updateRow.type === 'editReading';
      this.$findItem(this.formData.fieldList, 'currentPeriodReading').el.disabled = this.updateRow.type === 'editReading';
      this.$findItem(this.formData.fieldList, 'priorPeriodReadingNew').show = this.updateRow.type === 'editReading';
    },
    methods: {
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      async handleEvent(ev) {
        switch (ev) {
          case 'priorPeriodReading':
          case 'currentPeriodReading':
          case 'priorPeriodReadingNew':
            console.log(this.form, 'this.form');
            // 计算金额
            const amount = await calProductAmount({
              ...this.form,
              priorPeriodReading: this.form[ev === 'priorPeriodReadingNew' ? 'priorPeriodReadingNew' : 'priorPeriodReading'],
            });
            this.form.amount = amount > 0 ? amount : 0;
            // this.form.receivableAmount = this.form.amount;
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
                } else if (this.form.type === 'editReading') {
                  if (this.form.priorPeriodReadingNew > this.form.currentPeriodReading) {
                    return this.$message.error(
                      `修改后上期读数【${this.form.priorPeriodReadingNew}】不能大于本期读数【${this.form.currentPeriodReading}】`
                    );
                  }
                  await updateReceivable(
                    {
                      amount: this.form.amount,
                      currentPeriodReading: this.form.currentPeriodReading,
                      meterReadingId: this.form.meterReadingId,
                      priorPeriodReading: this.form.priorPeriodReadingNew,
                      receivableAmount: this.form.receivableAmount,
                      receivableMonth: this.form.receivableMonth,
                    },
                    'updatePriorPeriodReading'
                  );
                  this.$store.dispatch(`table/getTableData`);
                } else {
                  const payload = {
                    params: {
                      ...this.form,
                    },
                  };
                  if (this.form.readingStatus === 2) {
                    await updateReceivable(
                      payload.params,
                      this.Big(this.updateRow.amount).gt(0) ? 'updateMeterReadingNoZero' : 'updateReceivable'
                    );
                    this.$store.dispatch(`table/getTableData`);
                  } else {
                    await this.handleUpdate(payload);
                  }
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
