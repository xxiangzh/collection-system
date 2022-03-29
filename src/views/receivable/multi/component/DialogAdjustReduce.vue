<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogData.show"
    width="600px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      label-width="80px"
    >
      <template v-slot:form-adjust>
        <div style="display: flex">
          <el-form-item prop="adjustType" :rules="[{ required: true, message: '请选择方案', trigger: ['blur', 'change'] }]">
            <el-select
              v-model="formData.data.adjustType"
              @input="
                (v) => {
                  formData.ref.clearValidate('adjustRatio');
                  formData.ref.clearValidate('adjustAmount');
                  $set(formData.data, v === '0' ? 'adjustAmount' : 'adjustRatio', '');
                }
              "
              placeholder="请选择方案"
              style="margin-right: 10px"
            >
              <el-option label="按比例" value="0" />
              <el-option label="按金额" value="1" />
            </el-select>
          </el-form-item>
          <el-form-item prop="increase" :rules="[{ required: true, message: '请选择范围', trigger: ['blur', 'change'] }]">
            <el-select
              v-model="formData.data.increase"
              :disabled="!formData.data.adjustType"
              placeholder="请选择范围"
              style="margin-right: 10px"
              @input="
                (v) =>
                  v === 'true'
                    ? (formData.data.adjustRatio &&
                        formData.data.adjustRatio !== '0' &&
                        formData.ref.clearValidate('adjustRatio'),
                      formData.data.adjustAmount &&
                        formData.data.adjustAmount !== '0' &&
                        formData.ref.clearValidate('adjustAmount'))
                    : formData.ref.validateField(formData.data.adjustType === '0' ? 'adjustRatio' : 'adjustAmount')
              "
            >
              <el-option label="上调" value="true" />
              <el-option label="下调" value="false" />
            </el-select>
          </el-form-item>
          <el-form-item
            prop="adjustRatio"
            v-if="formData.data.adjustType === '0'"
            :rules="[
              { required: true, message: '请输入调整比例', trigger: ['blur', 'change'] },
              {
                validator: (rule, value, callback) => {
                  if (formData.data.adjustType === '0' && !formData.data.adjustRatio) {
                    callback('请输入调整比例');
                  } else if (formData.data.adjustType === '0' && !(formData.data.adjustRatio > 0)) {
                    callback('比例必须大于0');
                  } else if (
                    formData.data.adjustType === '0' &&
                    formData.data.increase === 'false' &&
                    formData.data.adjustRatio > 100
                  ) {
                    callback('下调幅度不能超过100%');
                  }
                },
                trigger: ['blur', 'change'],
              },
            ]"
          >
            <el-input
              style="width: 200px"
              :disabled="!formData.data.adjustType || !formData.data.increase"
              :value="formData.data.adjustRatio"
              v-inputLimit="{ limit: 2, type: '+' }"
              @input="
                (val) => {
                  if (!(val > 100000000)) $set(formData.data, 'adjustRatio', val);
                }
              "
            >
              <i slot="suffix">%</i>
            </el-input>
          </el-form-item>
          <el-form-item
            prop="adjustAmount"
            v-else
            :rules="[
              { required: true, message: '请输入调整金额', trigger: ['blur', 'change'] },
              {
                validator: (rule, value, callback) => {
                  if (formData.data.adjustType === '1' && !formData.data.adjustAmount) {
                    callback('请输入调整金额');
                  } else if (formData.data.adjustType === '1' && !(formData.data.adjustAmount > 0)) {
                    callback(`调整金额必须大于0`);
                  } else if (
                    formData.data.adjustType === '1' &&
                    formData.data.increase === 'false' &&
                    formData.data.adjustAmount > Number(formData.data.baseUnpaidAmount)
                  ) {
                    callback(`下调金额不能超过${formData.data.baseUnpaidAmount}`);
                  }
                },
                trigger: ['blur', 'change'],
              },
            ]"
          >
            <el-input
              style="width: 200px"
              :disabled="!formData.data.adjustType || !formData.data.increase"
              :value="formData.data.adjustAmount"
              v-inputLimit="{ limit: 2, type: '+' }"
              @input="
                (val) => {
                  if (!(val > 100000000)) $set(formData.data, 'adjustAmount', val);
                }
              "
            />
          </el-form-item>
        </div>
      </template>
      <template v-slot:form-baseUnpaidAmount>
        <span style="color: #2d73da">{{ formData.data.baseUnpaidAmount }}</span> 元
      </template>
      <template v-slot:form-penalUnpaidAmount>
        <span style="color: #2d73da">{{ formData.data.penalUnpaidAmount }}</span> 元
      </template>
    </elm-form>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')">确定</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { deepClone } from '@/utils/util';
  import Api from '../service/api';

  export default {
    name: 'DialogAdjustReduce',
    props: ['dialogData'],
    data() {
      return {
        formData: {
          ref: null,
          rules: {},
          data: {
            adjust: '_',
          },
          btnList: [],
          fieldList: [],
        },
        reduceFieldList: [
          {
            label: '违约金',
            value: 'penalUnpaidAmount',
            type: 'slot',
          },
          {
            label: '减免金额',
            value: 'deductionAmount',
            type: 'input',
            required: true,
            el: {
              type: 'number',
            },
          },
        ],
        adjustFieldList: [
          {
            label: '基本费',
            value: 'baseUnpaidAmount',
            type: 'slot',
          },
          {
            label: '调整金额',
            value: 'adjust',
            type: 'slot',
            required: true,
          },
          {
            label: '调整原因',
            value: 'description',
            type: 'input',
            required: true,
            el: {
              type: 'textarea',
            },
          },
        ],
      };
    },
    watch: {
      'dialogData.show': {
        handler(val) {
          if (val) {
            this.formData.data = {
              ...this.formData.data,
              ...deepClone(this.dialogData.data),
            };
            this.formData.fieldList = this.dialogData.type === '基本费' ? this.adjustFieldList : this.reduceFieldList;
            this.formData.rules =
              this.dialogData.type === '基本费'
                ? {}
                : {
                    deductionAmount: [
                      {
                        validator: (rule, value, callback) => {
                          if (this.formData.data.deductionAmount < 0) {
                            callback(new Error(`减免金额必须大于0`));
                          } else if (this.formData.data.adjustAmount > Number(this.formData.data.penalUnpaidAmount)) {
                            callback(new Error(`下调金额不能超过${this.formData.data.penalUnpaidAmount}`));
                          } else {
                            callback();
                          }
                        },
                        trigger: ['blur', 'change'],
                      },
                    ],
                  };
          } else {
            this.formData.fieldList = [];
          }
        },
      },
    },
    methods: {
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                await Api.baseApi(this.formData.data, this.dialogData.type === '基本费' ? 'adjust' : 'reduction');
                this.$emit('after');
                this.handleClick('cancel');
              }
            });
            break;
          case 'cancel':
            this.formData.ref.resetFields();
            this.$set(this.dialogData, 'show', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
<style lang="scss" scoped></style>
