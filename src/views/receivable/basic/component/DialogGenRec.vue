<template>
  <div class="dialog-gen-rec">
    <el-dialog
      @close="handleClick('cancel')"
      title="生成不整月应收"
      lock-scroll
      class="normal-dialog scroll-dialog form-dialog"
      :visible.sync="dialogVisible"
      top="40px"
      width="790px"
    >
      <el-form label-width="130px">
        <el-form-item label="计费对象">
          <el-input v-model="form.chargeObjectName" disabled />
        </el-form-item>
      </el-form>

      <template v-if="form.chargeProducts.length > 0">
        <div style="padding: 10px 0; margin: -15px 0 -5px 0"><el-divider /></div>
        <el-form ref="form" class="elm-form chargeForm" label-width="130px" :model="form" :rules="rules">
          <el-form-item label="收费项" required />
          <template v-for="(item, index) in form.chargeProducts">
            <template v-if="item.feeRuleId !== '5'">
              <!-- 能耗类 -->
              <template v-if="item.isEnergy">
                <el-form-item :key="`${item.id}${item.subMeterNo}`" :prop="`chargeProducts[${index}].amountNew`">
                  <template slot="label">
                    <el-checkbox style="margin-right: 10px" @change="(val) => checkFeeItem(val, item)" />
                    {{ item.name }}
                  </template>
                  <div style="display: flex; align-items: center">
                    <el-form-item
                      inline
                      :prop="`chargeProducts.${index}.amountNew`"
                      :rules="checkList.includes(`${item.id}${item.subMeterNo}`) ? rules.amountNew : []"
                    >
                      <el-input type="text" style="width: 144px" disabled v-model="form.chargeProducts[index].amountNew" />
                      <el-button type="primary" plain style="margin-left: 10px" @click="adjustMeter(item)">调整读数</el-button>
                    </el-form-item>
                    <el-form-item
                      label-width="100px"
                      label="计费日期"
                      inline
                      :prop="`chargeProducts.${index}.periodDate`"
                      :rules="checkList.includes(`${item.id}${item.subMeterNo}`) ? rules.periodDate : []"
                    >
                      <el-date-picker
                        v-model="form.chargeProducts[index].periodDate"
                        type="daterange"
                        start-placeholder="开始日期"
                        end-placeholder="结束日期"
                        value-format="yyyy-MM-dd"
                        :clearable="false"
                        :picker-options="currentMonthPickOption"
                        @change="
                          (val) => {
                            form.chargeProducts[index].periodStartDate = val[0];
                            form.chargeProducts[index].periodEndDate = val[1];
                          }
                        "
                      />
                    </el-form-item>
                  </div>
                  <div v-if="item.subMeterNo" style="font-size: 12px; color: #aaa; line-height: 2">
                    仪表号：{{ item.subMeterNo }}
                  </div>
                </el-form-item>
              </template>

              <!-- 非能耗类 -->
              <template v-else-if="!item.isEnergy">
                <el-form-item :key="item.id">
                  <template slot="label">
                    <el-checkbox style="margin-right: 10px" @change="(val) => checkFeeItem(val, item, index)" />
                    {{ item.name }}
                  </template>
                  <div style="display: flex; align-items: center">
                    <el-form-item inline :prop="`chargeProducts.${index}.amountNew`" :rules="rules.amountNew">
                      <el-input-number
                        v-model="form.chargeProducts[index].amountNew"
                        :disabled="form.chargeProducts[index].autoRatio"
                        :min="0"
                        :precision="form.chargeProducts[index].moneyUnit * 1"
                        :controls="false"
                      />
                    </el-form-item>
                    <el-form-item
                      label-width="100px"
                      label="计费日期"
                      inline
                      :prop="`chargeProducts.${index}.periodDate`"
                      :rules="rules.periodDate"
                    >
                      <el-date-picker
                        v-model="form.chargeProducts[index].periodDate"
                        type="daterange"
                        start-placeholder="开始日期"
                        end-placeholder="结束日期"
                        value-format="yyyy-MM-dd"
                        :clearable="false"
                        :picker-options="currentMonthPickOption"
                        @change="
                          (val) => {
                            form.chargeProducts[index].periodStartDate = val[0];
                            form.chargeProducts[index].periodEndDate = val[1];
                            proportionalCal(form.chargeProducts[index].autoRatio, index);
                          }
                        "
                      />
                    </el-form-item>
                  </div>
                  <div style="margin-top: 10px">
                    <el-checkbox
                      style="margin-left: 8px"
                      v-model="form.chargeProducts[index].autoRatio"
                      @change="(v) => proportionalCal(v, index)"
                      :disabled="form.chargeProducts[index].periodDate.length === 0"
                    >
                      <span>按实际天数计算</span>
                      <span style="font-size: 12px">
                        （全月金额：<span style="color: #2d73da">{{ item.amount }}元 / 月</span>）
                      </span>
                    </el-checkbox>
                  </div>
                </el-form-item>
              </template>
            </template>
          </template>
        </el-form>
      </template>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleClick('save')" :disabled="form.chargeProducts.length === 0" v-preventReClick>
          生成应收
        </el-button>
        <el-button @click="handleClick('cancel')">取消</el-button>
      </span>
    </el-dialog>
    <dialog-meter v-if="dialogMeterShow" v-model="dialogMeterShow" :update-row="uData" :meterData.sync="meterData" />
  </div>
</template>

<script lang="jsx">
  import { Loading } from 'element-ui';
  import { mapActions } from 'vuex';
  import { diffDate, formatTime } from '@/utils/util';
  import DialogMeter from './DialogMeter.vue';
  import { fetch } from '../service/interactors.js';

  export default {
    components: { DialogMeter },
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        checkList: [],
        dialogMeterShow: false,
        uData: {},
        meterData: {},
        dialogVisible: true,
        form: {
          chargeProducts: [],
        },
        rules: {
          amountNew: [
            {
              validator: (rule, value, callback) => {
                const { id, subMeterNo } = this.form.chargeProducts[rule.field.split('.')[1]];
                if (this.checkList.includes(`${id}${subMeterNo}`) && !value && value !== 0) {
                  callback(new Error('金额不能为空'));
                } else {
                  callback();
                }
              },
              trigger: 'blur',
            },
          ],
          periodDate: [
            {
              validator: (rule, value, callback) => {
                const { id, subMeterNo } = this.form.chargeProducts[rule.field.split('.')[1]];
                if (this.checkList.includes(`${id}${subMeterNo}`) && value.length === 0) {
                  callback(new Error('计费日期不能为空'));
                } else {
                  callback();
                }
              },
              trigger: 'blur',
            },
          ],
        },
        currentMonthPickOption: {
          disabledDate: (time) => {
            return (
              new Date(time).getFullYear() !== new Date().getFullYear() || new Date(time).getMonth() !== new Date().getMonth()
            );
          },
        },
      };
    },
    watch: {
      meterData(curItem) {
        const curIndex = this.form.chargeProducts.findIndex(
          (item) => `${curItem.id}${curItem.subMeterNo}` === `${item.id}${item.subMeterNo}`
        );
        this.$set(this.form.chargeProducts, curIndex, {
          ...this.form.chargeProducts[curIndex],
          ...curItem,
        });
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
      };
      this.initFeeList();
    },
    methods: {
      ...mapActions('table', ['getTableData']),

      // 按天数计算
      proportionalCal(val, index) {
        if (val) {
          const { periodStartDate, periodEndDate } = this.form.chargeProducts[index];
          const days = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate();
          const { dayCount } = diffDate(periodStartDate, periodEndDate);
          this.form.chargeProducts[index].amountNew =
            dayCount > days ? 0 : this.Big(this.form.chargeProducts[index].amount).times(dayCount).div(days).toFixed(2);
        } else {
          this.form.chargeProducts[index].amountNew = this.form.chargeProducts[index].amount;
        }
        this.$refs.form.validateField(`chargeProducts.${index}.amountNew`);
      },

      // 勾选收费项
      checkFeeItem(val, item, index) {
        if (val) {
          this.checkList.push(`${item.id}${item.subMeterNo}`);
        } else {
          this.checkList.splice(
            this.checkList.findIndex((i) => `${i.id}${i.subMeterNo}` === `${item.id}${item.subMeterNo}`),
            1
          );
          this.$refs.form.clearValidate(`chargeProducts.${index}.amountNew`);
          this.$refs.form.clearValidate(`chargeProducts.${index}.periodDate`);
        }
      },

      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            this.$refs.form.validate(async (valid) => {
              if (valid) {
                if (this.checkList.length === 0) {
                  this.$message.warning('请选择收费项');
                } else {
                  const loading = Loading.service({
                    lock: true,
                    text: '处理中，请稍等',
                    background: 'rgba(0, 0, 0, 0)',
                    fullscreen: true,
                  });
                  try {
                    const { projectId, chargeObjectId, chargeObjectName, chargeObjectType, customerId, customerType } = this.form;
                    await fetch(
                      {
                        projectId,
                        chargeObjectId,
                        chargeObjectName,
                        chargeObjectType,
                        customerId,
                        customerType,
                        chargeProducts: this.checkList.map((item) => {
                          const {
                            amount,
                            autoRatio,
                            categoryId,
                            categoryName,
                            currentPeriodReading,
                            priorPeriodReading,
                            usage,
                            productId,
                            productName,
                            amountNew,
                            currentPeriodReadingNew,
                            usageNew,
                            subMeterNo,
                            periodStartDate,
                            periodEndDate,
                          } = this.form.chargeProducts.find((i) => `${i.id}${i.subMeterNo}` === item);
                          return {
                            amount,
                            autoRatio,
                            categoryId,
                            categoryName,
                            currentPeriodReading,
                            priorPeriodReading,
                            usage,
                            productId,
                            productName,
                            amountNew,
                            currentPeriodReadingNew,
                            usageNew,
                            subMeterNo,
                            periodStartDate,
                            periodEndDate,
                          };
                        }),
                      },
                      'sectionCreate'
                    );
                    setTimeout(() => {
                      this.$message.success('生成成功');
                      loading.close();
                      this.getTableData();
                      this.$emit('input', false);
                    }, 2000);
                  } catch (error) {
                    loading.close();
                  }
                }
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

      // 初始化收费项列表
      async initFeeList() {
        const data = await fetch(this.form, 'detailFeeList');
        if (data.length === 0 || data.filter((item) => item.feeRuleId !== '5').length === 0) {
          this.$message.error('当前收费对象没有收费项');
          this.form.chargeProducts = [];
        } else {
          this.form.chargeProducts = data.map((item, index) => {
            const { amount, currentPeriodReading, usage } = item;
            return {
              ...item,
              autoRatio: item?.autoRatio || false,
              amountNew: item.isEnergy
                ? 0
                : this.form.chargeProducts.length > 0 && this.form.chargeProducts[index].amountNew
                ? this.form.chargeProducts[index].amountNew
                : amount,
              currentPeriodReadingNew: currentPeriodReading,
              usageNew: usage,
              subMeterNo: item.subMeterNo ?? '',
              periodDate: item.periodStartDate && item.periodEndDate ? [item.periodStartDate, item.periodEndDate] : [],
            };
          });
        }
      },

      // 调整读表
      adjustMeter(item) {
        if (!this.checkList.includes(`${item.id}${item.subMeterNo}`)) {
          this.$message.warning('请先勾选收费项');
        } else if (item.periodDate.length === 0) {
          this.$message.warning('请先选择计费日期');
        } else {
          this.dialogMeterShow = true;
          const dateObj = {
            year: new Date(item.periodDate[0]).getFullYear(),
            month: new Date(item.periodDate[0]).getMonth(),
          };
          this.uData = {
            ...this.form,
            ...this.updateRow,
            ...item,
            currentPeriodReadingNew: '',
            amountNew: '',
            usageNew: '',
            receivableMonth: formatTime(new Date(dateObj.year, dateObj.month, 1), '{y}-{m}-{d}'),
            feeMonth: formatTime(new Date(dateObj.year, dateObj.month, 1), '{y}-{m}-{d}'),
            feeStartDate: item.periodDate[0],
            feeEndDate: item.periodDate[1],
          };
        }
      },
    },
  };
</script>
<style scoped>
  .dialog-gen-rec::v-deep .el-dialog__footer {
    margin: 0;
  }
  .dialog-gen-rec::v-deep .el-form .el-form-item__content .el-input {
    width: 240px;
  }
  .dialog-gen-rec::v-deep .el-checkbox__input.is-checked + .el-checkbox__label {
    color: #606266;
  }
</style>
