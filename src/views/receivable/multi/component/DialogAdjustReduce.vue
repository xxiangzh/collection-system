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
          <el-select v-model="formData.data.adjustType" placeholder="请选择方案" style="margin-right: 10px">
            <el-option label="按比例" value="0" />
            <el-option label="按金额" value="1" />
          </el-select>
          <el-select
            v-model="formData.data.increase"
            :disabled="!formData.data.adjustType"
            placeholder="请选择范围"
            style="margin-right: 10px"
          >
            <el-option label="上调" value="true" />
            <el-option label="下调" value="false" />
          </el-select>
          <el-input
            style="width: 200px"
            v-if="formData.data.adjustType === '0'"
            v-model="formData.data.adjustRatio"
            type="number"
            :disabled="!formData.data.adjustType || !formData.data.increase"
          >
            <i slot="suffix">%</i>
          </el-input>
          <el-input
            style="width: 200px"
            type="number"
            v-else
            v-model="formData.data.adjustAmount"
            :disabled="!formData.data.adjustType || !formData.data.increase"
          />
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
            value: 'adjustReason',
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
                ? {
                    adjust: [
                      {
                        validator: (rule, value, callback) => {
                          if (!this.formData.data.adjustType) {
                            callback(new Error('请选择方案'));
                          } else if (!this.formData.data.increase) {
                            callback(new Error('请选择范围'));
                          } else if (
                            (this.formData.data.adjustType === '0' && !this.formData.data.adjustRatio) ||
                            (this.formData.data.adjustType === '1' && !this.formData.data.adjustAmount)
                          ) {
                            callback(new Error('请输入调整金额'));
                          } else if (this.formData.data.adjustType === '0' && this.formData.data.adjustRatio < 0) {
                            callback(new Error('比例必须大于0'));
                          } else if (
                            this.formData.data.adjustType === '0' &&
                            this.formData.data.increase === 'false' &&
                            this.formData.data.adjustRatio > 100
                          ) {
                            callback(new Error('下调幅度不能超过100%'));
                          } else if (this.formData.data.adjustType === '1' && this.formData.data.adjustAmount < 0) {
                            callback(new Error(`调整金额必须大于0`));
                          } else if (
                            this.formData.data.adjustType === '1' &&
                            this.formData.data.increase === 'false' &&
                            this.formData.data.adjustAmount > Number(this.formData.data.baseUnpaidAmount)
                          ) {
                            callback(new Error(`下调金额不能超过${this.formData.data.baseUnpaidAmount}`));
                          } else {
                            callback();
                          }
                        },
                        trigger: ['blur', 'change'],
                      },
                    ],
                  }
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
