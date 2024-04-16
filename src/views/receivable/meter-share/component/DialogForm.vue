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
  import { calProductAmount, updateReceivable, updateShareMeterReadingConfirm } from '../service/interactors';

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
        return this.updateRow.type === 'updateCurrentPeriodReading'
          ? '修改本期读数'
          : this.updateRow.type === 'updatePriorPeriodReading'
          ? '修改上期读数'
          : '抄表读数修改';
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
      const btnArr = this.$store.state.menu?.buttonData?.[this.$router.currentRoute.path]?.button || [];
      this.$findItem(this.formData.fieldList, 'priorPeriodReading').el.disabled =
        this.updateRow.readingStatus === 2 || !btnArr.includes('PAGE_UPDATE_PRIOR_PERIOD_READING');
      this.$findItem(this.formData.fieldList, 'currentPeriodReading').el.disabled =
        this.updateRow.readingStatus === 2 || !btnArr.includes('PAGE_UPDATE_CURRENT_PERIOD_READING');
      this.$findItem(this.formData.fieldList, 'priorPeriodReadingNew').show = this.updateRow.type === 'updatePriorPeriodReading';
      this.$findItem(this.formData.fieldList, 'currentPeriodReadingNew').show =
        this.updateRow.type === 'updateCurrentPeriodReading';
      this.calPeriodUsage();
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
          case 'currentPeriodReadingNew':
            console.log(this.form, 'this.form');
            // 计算金额
            const form = this.getFormResult();
            const amount = await calProductAmount(form);
            this.calPeriodUsage();
            this.form.amount = amount > 0 ? amount : 0;
            // this.form.receivableAmount = this.form.amount;
            break;
          default:
            break;
        }
      },
      getFormResult() {
        const form = { ...this.form };
        if (this.updateRow.type === 'updatePriorPeriodReading') {
          form.priorPeriodReading = form.priorPeriodReadingNew;
        }
        if (this.updateRow.type === 'updateCurrentPeriodReading') {
          form.currentPeriodReading = form.currentPeriodReadingNew;
        }
        return form;
      },
      calPeriodUsage() {
        const { currentPeriodReading, currentPeriodReadingNew, priorPeriodReading, priorPeriodReadingNew, meterMagnification } =
          this.form;
        const periodUsage = this.Big(
          currentPeriodReadingNew != null && currentPeriodReadingNew !== '' ? currentPeriodReadingNew : currentPeriodReading
        )
          .minus(priorPeriodReadingNew != null && priorPeriodReadingNew !== '' ? priorPeriodReadingNew : priorPeriodReading)
          .times(meterMagnification ?? 1)
          .toNumber();
        this.$set(this.form, 'periodUsage', periodUsage > 0 ? periodUsage : 0);
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            if (
              !['updatePriorPeriodReading', 'updateCurrentPeriodReading'].includes(this.updateRow.type) &&
              this.form.priorPeriodReading > this.form.currentPeriodReading
            ) {
              return this.$message.error('本期读数要大于上期读数!');
            }
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                if (this.form.source === 'import') {
                  this.form.currentPeriodUsage = this.form.currentPeriodReading - this.form.priorPeriodReading;
                  this.$emit('save', this.form);
                } else if (['updatePriorPeriodReading', 'updateCurrentPeriodReading'].includes(this.updateRow.type)) {
                  const form = this.getFormResult();
                  if (form.priorPeriodReading > form.currentPeriodReading) {
                    return this.$message.error(
                      this.updateRow.type === 'updatePriorPeriodReading'
                        ? `修改后上期读数不能大于本期读数`
                        : `修改后本期读数不能小于上期读数`
                    );
                  }
                  const params = {
                    amount: form.amount,
                    currentPeriodReading: form.currentPeriodReading,
                    meterReadingId: form.meterReadingId,
                    priorPeriodReading: form.priorPeriodReading,
                    receivableAmount: form.receivableAmount,
                    receivableMonth: form.receivableMonth,
                  };
                  await updateShareMeterReadingConfirm(params);
                  await updateReceivable(params, 'updatePriorPeriodReading');
                  this.$store.dispatch(`table/getTableData`);
                } else {
                  const payload = {
                    params: {
                      ...this.form,
                    },
                  };
                  await this.handleUpdate(payload);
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
