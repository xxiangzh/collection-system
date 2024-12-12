<template>
  <div>
    <el-dialog
      @close="handleClick('cancel')"
      :title="`${updateRow.name}读数更新`"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogVisible"
      width="400px"
      top="300px"
    >
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        @handleClick="handleClick"
        label-width="80px"
      >
        <template v-slot:form-currentPeriodReadingNew>
          <el-input
            type="text"
            v-inputLimit="{ limit: readingPrecision, type: '+' }"
            :value="form.currentPeriodReadingNew"
            @input="curReadingInput"
          />
        </template>
      </elm-form>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleClick('save')" v-preventReClick>确认</el-button>
        <el-button @click="handleClick('cancel')">取消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script lang="jsx">
  import { mapState } from 'vuex';
  import { numberToFixed, formatDecimal, debounce, formatTime } from '@/utils/util';
  import { isNum } from '@/utils/validate';
  import { fetch } from '../service/interactors';
  import { Precision } from '@/enums/commonEnum';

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
        listTypeInfo: {},
        form: {
          currentPeriodReadingNew: '',
          amountNew: '',
          usageNew: '',
        },
        formData: {
          ref: null,
          rules: {
            currentPeriodReadingNew: [
              {
                validator: (rule, value, callback) => {
                  if (value < this.form.priorPeriodReadingForDisplay) {
                    callback(new Error('本期读数不能小于上期读数'));
                    // } else if (value < this.form.currentPeriodReading) {
                    //   callback(new Error(`本期读数不能小于原来读数: ${this.form.currentPeriodReading}`));
                  } else {
                    callback();
                  }
                },
                trigger: ['blur', 'change'],
              },
            ],
          },
          fieldList: [
            {
              label: '上期读数',
              // value: 'priorPeriodReading',
              value: 'priorPeriodReadingForDisplay', // 只是展示使用此字段，提交到后台的接口中仍然使用priorPeriodReading
              type: 'input',
              el: {
                disabled: true,
              },
            },
            {
              label: '本期读数',
              value: 'currentPeriodReadingNew',
              type: 'slot',
              required: true,
            },
            {
              label: '用量',
              value: 'usageNew',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            {
              label: '金额',
              value: 'amountNew',
              type: 'input',
              required: true,
              el: {
                disabled: true,
              },
            },
          ],
        },
        readingPrecision: Precision.Reading,
      };
    },
    watch: {
      'form.currentPeriodReadingNew': {
        // el-input的input事件无法加防抖，只能进行监控
        handler: debounce(async function (val) {
          if (val) {
            this.formData.ref.clearValidate('amountNew');
            const {
              roomNo,
              projectId,
              productId,
              priorPeriodReadingForDisplay,
              chargeObjectId,
              chargeObjectType,
              buildingId,
              meterReadingId,
              subMeterNo,
              magnification,
              customerId,
              customerType,
            } = this.form;
            const data = await fetch(
              {
                roomNo,
                projectId,
                productId,
                priorPeriodReading: priorPeriodReadingForDisplay,
                chargeObjectId,
                chargeObjectType,
                buildingId,
                meterReadingId,
                currentPeriodReading: val,
                subMeterNo,
                magnification,
                customerId,
                customerType,
              },
              'calProductAmount'
            );
            this.form.amountNew = !(data < 0) ? numberToFixed(data, 2) : '';
          }
        }, 150),
      },
    },
    created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
      };
    },
    computed: {
      ...mapState('user', ['userData']),
    },
    methods: {
      async curReadingInput(val) {
        if (isNum(val) && !(parseFloat(val) < 0) && parseFloat(val) < 100000000) {
          this.form.currentPeriodReadingNew = formatDecimal(val, Precision.Reading, '+');
          const { currentPeriodReadingNew, priorPeriodReadingForDisplay, magnification } = this.form;
          this.form.usageNew = !(currentPeriodReadingNew - priorPeriodReadingForDisplay < 0)
            ? this.Big(Number(currentPeriodReadingNew))
                .minus(Number(priorPeriodReadingForDisplay))
                .times(Number(magnification))
                .toNumber()
                .toFixed(Precision.Reading)
            : numberToFixed(0, Precision.Reading);
        } else if (val === '') {
          this.form.currentPeriodReadingNew = '';
          this.form.amountNew = '';
          this.form.usageNew = '';
        }
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                const {
                  projectId,
                  buildingId,
                  chargeObjectId,
                  chargeObjectType,
                  productId,
                  priorPeriodReading,
                  magnification,
                  amount,
                  receivableMonth,
                  subMeterNo,
                  feeMonth,
                  feeStartDate,
                  feeEndDate,
                  customerId,
                  customerType,
                } = this.form;
                await fetch(
                  {
                    projectId,
                    buildingId,
                    chargeObjectId,
                    chargeObjectType,
                    productId,
                    priorPeriodReading,
                    magnification,
                    amount,
                    receivableMonth,
                    currentPeriodReading: this.form.currentPeriodReadingNew,
                    receivableAmount: this.form.amountNew,
                    readingTime: formatTime(new Date()),
                    subMeterNo,
                    feeMonth,
                    feeStartDate,
                    feeEndDate,
                    customerId,
                    customerType,
                  },
                  'handworkInput'
                );
                const { amountNew, currentPeriodReadingNew, usageNew, id } = this.form;
                this.$emit('update:meterData', { amountNew, currentPeriodReadingNew, usageNew, id, subMeterNo });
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
<style scoped>
  .normal-dialog::v-deep .el-dialog__footer {
    margin: 0;
  }
</style>
