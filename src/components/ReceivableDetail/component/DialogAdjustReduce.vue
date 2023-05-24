<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    :width="dialogData.type === '基本费' ? '600px' : '360px'"
  >
    <el-form :model="formData.data" :rules="formRules" ref="formData" label-width="80px">
      <template v-if="dialogData.type === '基本费'">
        <el-form-item label="基本费">
          <span style="color: #2d73da">
            {{ formData.data.productPendingAmount }}
          </span>
          元
        </el-form-item>
        <el-form-item label="调整金额" required>
          <div style="display: flex">
            <el-form-item prop="adjustType" :rules="[{ required: true, message: '请选择方案', trigger: ['blur', 'change'] }]">
              <el-select
                v-model="formData.data.adjustType"
                placeholder="请选择方案"
                style="width: 120px; margin-right: 10px"
                @input="adjustTypeInput"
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
                style="width: 150px; margin-right: 10px"
                @input="increaseInput"
              >
                <el-option label="上调" value="true" />
                <el-option label="下调" value="false" />
              </el-select>
            </el-form-item>
            <el-form-item prop="adjustRatioPercent" v-if="formData.data.adjustType === '0'">
              <el-input
                style="width: 150px"
                :disabled="!formData.data.adjustType || !formData.data.increase"
                :value="formData.data.adjustRatioPercent"
                v-inputLimit="{ limit: 2, type: '+' }"
                @input="
                  (val) => {
                    if (!(val > 100000000)) {
                      $set(
                        formData.data,
                        'adjustRatio',
                        Big(val || 0)
                          .div(100)
                          .toNumber()
                          .toFixed(2)
                      );
                      $set(formData.data, 'adjustRatioPercent', val);
                    }
                  }
                "
              >
                <i slot="suffix">%</i>
              </el-input>
            </el-form-item>
            <el-form-item prop="adjustAmount" v-else>
              <el-input
                style="width: 150px"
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
        </el-form-item>
        <el-form-item label="调整原因" prop="description">
          <el-input type="textarea" v-model="formData.data.description" placeholder="请输入调整原因" />
        </el-form-item>
      </template>
      <template v-else>
        <el-form-item label="违约金">
          <span style="color: #2d73da">{{ formData.data.penalAmount }}</span> 元
        </el-form-item>
        <el-form-item label="调整金额" prop="deductionAmount">
          <el-input
            style="width: 200px"
            placeholder="请输入调整金额"
            :value="formData.data.deductionAmount"
            v-inputLimit="{
              limit: 2,
              type: '+-',
              min: Big(0)
                .minus(Number(formData.data.penalAmount || 0))
                .toNumber(),
            }"
            @input="
              (val) => {
                if (!(val > 100000000)) $set(formData.data, 'deductionAmount', val);
              }
            "
          />
        </el-form-item>
        <el-form-item label="调整原因" prop="adjustReason">
          <el-input
            type="textarea"
            v-model="formData.data.adjustReason"
            placeholder="请输入调整原因"
            :autosize="{ minRows: 2, maxRows: 10 }"
            resize="none"
            maxlength="100"
          />
        </el-form-item>
      </template>
    </el-form>
    <span slot="footer">
      <el-button type="primary" @click="handleClick('save')" :loading="loading">确定</el-button>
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
        loading: false,
        dialogVisible: false,
        formData: {
          data: {
            adjustType: '',
            adjustRatio: '',
            adjustRatioPercent: '',
            adjustAmount: '',
            increase: '',
            description: '',
            deductionAmount: '',
          },
        },
        formRules: {
          adjustRatioPercent: [
            { required: true, message: '请输入调整比例', trigger: ['blur', 'change'] },
            {
              validator: (rule, value, callback) => {
                if (
                  this.formData.data.adjustType === '0' &&
                  !this.formData.data.adjustRatioPercent &&
                  this.formData.data.adjustRatioPercent !== 0
                ) {
                  callback('请输入调整比例');
                } else if (this.formData.data.adjustType === '0' && !(this.formData.data.adjustRatioPercent > 0)) {
                  callback('比例必须大于0');
                } else if (
                  this.formData.data.adjustType === '0' &&
                  this.formData.data.increase === 'false' &&
                  this.formData.data.adjustRatioPercent > 100
                ) {
                  callback('下调幅度不能超过100%');
                } else {
                  callback();
                }
              },
              trigger: ['blur', 'change'],
            },
          ],
          adjustAmount: [
            { required: true, message: '请输入调整金额', trigger: ['blur', 'change'] },
            {
              validator: (rule, value, callback) => {
                if (this.formData.data.adjustType === '1' && !this.formData.data.adjustAmount) {
                  callback('请输入调整金额');
                } else if (this.formData.data.adjustType === '1' && !(this.formData.data.adjustAmount > 0)) {
                  callback(`调整金额必须大于0`);
                } else if (
                  this.formData.data.adjustType === '1' &&
                  this.formData.data.increase === 'false' &&
                  this.formData.data.adjustAmount > Number(this.formData.data.productPendingAmount)
                ) {
                  callback(`下调金额不能超过${this.formData.data.productPendingAmount}`);
                } else {
                  callback();
                }
              },
              trigger: ['blur', 'change'],
            },
          ],
          description: [{ required: true, message: '请输入调整原因', trigger: ['blur', 'change'] }],
          deductionAmount: [{ required: true, message: '请输入调整金额', trigger: ['blur', 'change'] }],
          adjustReason: [{ required: true, message: '请输入调整原因', trigger: ['blur', 'change'] }],
        },
      };
    },
    created() {
      this.$nextTick(async () => {
        this.dialogVisible = true;
        this.formData.data = {
          ...deepClone(this.dialogData.data),
          ...this.formData.data,
        };
      });
    },
    methods: {
      increaseInput(v) {
        v === 'true'
          ? this.$nextTick(() => {
              Number(this.formData.data.adjustRatioPercent) && this.$refs.formData.clearValidate('adjustRatioPercent');
              Number(this.formData.data.adjustAmount) && this.$refs.formData.clearValidate('adjustAmount');
            })
          : this.formData.data.adjustType === '0'
          ? Number(this.formData.data.adjustRatioPercent) && this.$refs.formData.validateField('adjustRatioPercent')
          : Number(this.formData.data.adjustAmount) && this.$refs.formData.validateField('adjustAmount');
      },
      adjustTypeInput(v) {
        this.$set(this.formData.data, v === '0' ? 'adjustAmount' : 'adjustRatioPercent', '');
        this.$nextTick(() => {
          this.$refs.formData.clearValidate('adjustRatioPercent');
          this.$refs.formData.clearValidate('adjustAmount');
        });
      },
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.$refs.formData.validate(async (valid) => {
              if (valid) {
                const {
                  adjustType,
                  description,
                  increase,
                  adjustRatio,
                  adjustAmount,
                  productId,
                  relationOrderId,
                  deductionAmount,
                  adjustReason,
                  penalId,
                  penalCode,

                  projectId,
                  receivableMonth,
                  masterOwnerId,
                  chargeObjectId,
                  chargeObjectType,
                  customerId,
                  customerType,
                  ownerName,
                  isFromContract,
                } = this.formData.data;
                try {
                  this.loading = true;
                  if (this.dialogData.type === '基本费') {
                    await Api.baseApi(
                      {
                        adjustType,
                        description,
                        increase,
                        adjustRatio,
                        adjustAmount,
                        productId,
                        relationOrderId,
                        projectId,
                        receivableMonth,
                        masterOwnerId,
                        chargeObjectId,
                        chargeObjectType,
                        customerId,
                        customerType,
                        ownerName,
                        isFromContract,
                      },
                      'adjust'
                    );
                  } else {
                    await Api.baseApi({ projectId, deductionAmount, adjustReason, penalId, penalCode }, 'reduction');
                  }
                  this.$emit('adjustAfter');
                  this.handleClick('cancel');
                } catch (error) {
                  this.loading = false;
                }
              }
            });
            break;
          case 'cancel':
            this.dialogVisible = false;
            setTimeout(() => {
              this.loading = false;
              this.$emit('input', false);
            }, 500);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
