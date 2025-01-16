<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    :width="dialogData.type === '基本费' ? '1000px' : '360px'"
  >
    <el-form :model="formData.data" :rules="formRules" ref="formData" label-width="80px">
      <template v-if="dialogData.type === '基本费'">
        <div class="el-form-item el-form-item--small">
          基本费
          <span class="ml-10" style="color: #2d73da">
            {{ formData.data.productPendingAmount }}
          </span>
          元
        </div>
        <elm-table
          class="el-form-item el-form-item--small"
          border
          :columns="adjustColumns"
          :data="adjustList"
          :showPagination="false"
          :highlight-current-row="false"
        />
        <el-form-item label="调整原因" prop="description">
          <el-input :autosize="{ minRows: 1 }" type="textarea" v-model="formData.data.description" placeholder="请输入调整原因" />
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
          description: [{ required: true, message: '请输入调整原因', trigger: ['blur', 'change'] }],
          deductionAmount: [{ required: true, message: '请输入调整金额', trigger: ['blur', 'change'] }],
          adjustReason: [{ required: true, message: '请输入调整原因', trigger: ['blur', 'change'] }],
        },
        adjustColumns: [
          {
            label: '明细编码',
            prop: 'recNo',
            width: 250,
            showOverflowTooltip: true,
          },
          {
            label: '明细金额',
            prop: 'balance',
            width: 150,
            showOverflowTooltip: true,
          },
          {
            label: '调整金额',
            prop: 'adjustAmount',
            showOverflowTooltip: true,
            renderHeader: () => (
              <span>
                <span style="color: red">*</span> 调整金额
              </span>
            ),
            /* eslint-disable no-unused-vars */
            render: (
              (h) =>
              (_, { row }) => {
                const ref = `form_${row.recNo}`;
                return (
                  <el-form ref={ref} inline props={{ model: row }}>
                    <el-form-item prop="adjustType">
                      <el-select
                        v-model={row.adjustType}
                        placeholder="请选择方案"
                        style="width: 150px;"
                        on-input={(v) => {
                          this.$set(row, v === '0' ? 'adjustAmount' : 'adjustRatioPercent', '');
                          this.$nextTick(() => {
                            this.$refs[ref].clearValidate('adjustRatioPercent');
                            this.$refs[ref].clearValidate('adjustAmount');
                          });
                        }}
                      >
                        <el-option label="按比例" value="0" />
                        <el-option label="按金额" value="1" />
                      </el-select>
                    </el-form-item>
                    <el-form-item prop="increase">
                      <el-select
                        v-model={row.increase}
                        disabled={!row.adjustType}
                        placeholder="请选择范围"
                        style="width: 150px;"
                        on-input={(v) => {
                          v === 'true'
                            ? this.$nextTick(() => {
                                Number(row.adjustRatioPercent) && this.$refs[ref].clearValidate('adjustRatioPercent');
                                Number(row.adjustAmount) && this.$refs[ref].clearValidate('adjustAmount');
                              })
                            : row.adjustType === '0'
                            ? Number(row.adjustRatioPercent) && this.$refs[ref].validateField('adjustRatioPercent')
                            : Number(row.adjustAmount) && this.$refs[ref].validateField('adjustAmount');
                        }}
                      >
                        <el-option label="上调" value="true" />
                        <el-option label="下调" value="false" />
                      </el-select>
                    </el-form-item>
                    {row.adjustType === '0' ? (
                      <el-form-item
                        prop="adjustRatioPercent"
                        rules={[
                          {
                            validator: (rule, value, callback) => {
                              if (row.adjustType === '0' && (row.adjustRatioPercent == null || row.adjustRatioPercent === '')) {
                                callback();
                              } else if (row.adjustType === '0' && !(row.adjustRatioPercent > 0)) {
                                callback('比例必须大于0');
                              } else if (row.adjustType === '0' && row.increase === 'false' && row.adjustRatioPercent > 100) {
                                callback('下调幅度不能超过100%');
                              } else {
                                callback();
                              }
                            },
                            trigger: ['blur', 'change'],
                          },
                        ]}
                      >
                        <el-input
                          style="width: 150px"
                          disabled={!row.adjustType || !row.increase}
                          value={row.adjustRatioPercent}
                          v-inputLimit={{ limit: 2, type: '+' }}
                          on-input={(val) => {
                            if (!(val > 100000000)) {
                              this.$set(
                                row,
                                'adjustRatio',
                                this.Big(val || 0)
                                  .div(100)
                                  .toNumber()
                                  .toFixed(2)
                              );
                              this.$set(row, 'adjustRatioPercent', val);
                            }
                          }}
                        >
                          <i slot="suffix">%</i>
                        </el-input>
                      </el-form-item>
                    ) : (
                      <el-form-item
                        prop="adjustAmount"
                        rules={[
                          {
                            validator: (rule, value, callback) => {
                              if (row.adjustType === '1' && (row.adjustAmount == null || row.adjustAmount === '')) {
                                callback();
                              } else if (row.adjustType === '1' && !(row.adjustAmount > 0)) {
                                callback(`调整金额必须大于0`);
                              } else if (
                                row.adjustType === '1' &&
                                row.increase === 'false' &&
                                row.adjustAmount > Number(row.balance)
                              ) {
                                callback(`下调金额不能超过${row.balance}`);
                              } else {
                                callback();
                              }
                            },
                            trigger: ['blur', 'change'],
                          },
                        ]}
                      >
                        <el-input
                          style="width: 150px"
                          disabled={!row.adjustType || !row.increase}
                          value={row.adjustAmount}
                          v-inputLimit={{ limit: 2, type: '+' }}
                          on-input={(val) => {
                            if (!(val > 100000000)) this.$set(row, 'adjustAmount', val);
                          }}
                        />
                      </el-form-item>
                    )}
                  </el-form>
                );
              }
            )(this.$createElement),
            /* eslint-enable no-unused-vars */
          },
        ],
        adjustList: [],
      };
    },
    created() {
      this.$nextTick(async () => {
        this.dialogVisible = true;
        this.formData.data = {
          ...deepClone(this.dialogData.data),
          ...this.formData.data,
        };
        if (this.dialogData.type === '基本费') {
          const {
            chargeObjectId,
            chargeObjectType,
            customerId,
            customerType,
            masterOwnerId,
            productId,
            projectId,
            receivableMonth,
          } = this.formData.data;
          const { data } = await Api.baseApi(
            {
              chargeObjectId,
              chargeObjectType,
              customerId,
              customerType,
              masterOwnerId,
              productId,
              projectId,
              receivableMonth,
            },
            'listbybill'
          );
          this.adjustList = data;
        }
      });
    },
    methods: {
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.$refs.formData.validate(async (valid) => {
              if (valid) {
                const {
                  description,
                  productId,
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
                    await Promise.all(this.adjustList.map((item) => this.$refs[`form_${item.recNo}`]?.validate()));
                    const adjustList = this.adjustList.filter((item) => {
                      return this.Big(item.adjustAmount || 0).gt(0) || this.Big(item.adjustRatio || 0).gt(0);
                    });
                    if (adjustList.length === 0) {
                      this.$message.warning('请至少调整一项');
                      throw new Error();
                    }
                    await Api.baseApi(
                      adjustList.map((item) => ({
                        adjustType: item.adjustType,
                        description,
                        increase: item.increase,
                        adjustRatio: item.adjustRatio,
                        adjustAmount: item.adjustAmount,
                        productId,
                        relationOrderId: item.relationOrderId,
                        projectId,
                        receivableMonth,
                        masterOwnerId,
                        chargeObjectId,
                        chargeObjectType,
                        customerId,
                        customerType,
                        ownerName,
                        isFromContract,
                        orderLineId: item.orderLineId,
                      })),
                      'adjustBatch'
                    );
                  } else {
                    await Api.baseApi(
                      {
                        projectId,
                        deductionAmount,
                        adjustReason,
                        penalId,
                        penalCode,
                        productId,
                        chargeObjectId,
                        chargeObjectType,
                        receivableMonth,
                        customerId,
                        customerType,
                      },
                      'reduction'
                    );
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
