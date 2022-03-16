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
        <template v-slot:form-currentPeriodReading>
          <el-input
            type="text"
            :value="form.currentPeriodReading"
            @input="curReadingInput"
          />
        </template>
      </elm-form>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleClick('save')">确认</el-button>
        <el-button @click="handleClick('cancel')">取消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script lang="jsx">
  import { fetch } from '../service/interactors';
  import { numberToFixed, formatDecimal, debounce } from '@/utils/util';
  import { isNum } from '@/utils/validate';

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
        form: {},
        formData: {
          ref: null,
          rules: {
            currentPeriodReading: [{
              validator: (rule, value, callback) => {
                if(value < this.form.priorPeriodReading) {
                  callback(new Error('本期读数不能小于上期读数'))
                } else {
                  callback()
                }
              },
              trigger: ['blur', 'change']
            }]
          },
          fieldList: [
            {
              label: '上期读数',
              value: 'priorPeriodReading',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            {
              label: '本期读数',
              value: 'currentPeriodReading',
              type: 'slot',
              required: true,
            },
            {
              label: '用量',
              value: 'usage',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            {
              label: '金额',
              value: 'amount',
              type: 'input',
              required: true,
              el: {
                disabled: true,
              },
            },
          ],
        },
      };
    },
    watch: {
      'form.currentPeriodReading': {
        // el-input的input事件无法加防抖，只能进行监控
        handler: debounce(async function(val) {
          if(val) {
            this.form.amount = ''
            this.formData.ref.clearValidate('amount')
            const data = await fetch({
              ...this.form,
              currentPeriodReading: this.form.currentPeriodReading
            }, 'calProductAmount');
            this.form.amount = numberToFixed(data, 2)
          }
        }, 150)
      }
    },
    created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
      }
    },
    methods: {
      async curReadingInput(val) {
        if (isNum(val) && !(parseFloat(val) < 0) && parseFloat(val) < 100000000) {
          this.form.currentPeriodReading = formatDecimal(val, 2, '+')
          this.form.usage = !(this.form.currentPeriodReading - this.form.priorPeriodReading < 0) ? numberToFixed(this.form.currentPeriodReading - this.form.priorPeriodReading, 2) : numberToFixed(0, 2)
        } else if(val === '') {
          this.form.currentPeriodReading = ''
          this.form.amount = ''
          this.form.usage = ''
        } 
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate((valid) => {
              if (valid) {
                this.$emit('update:meterData', this.form);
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
  ::v-deep .el-dialog__footer {
    margin: 0;
  }
</style>
