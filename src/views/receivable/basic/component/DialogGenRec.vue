<template>
  <div>
    <el-dialog
      @close="handleClick('cancel')"
      :title="dialogTitle"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogVisible"
      width="550px"
    >
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="formData.fieldList[updateRow.dialogAction]"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        @handleClick="handleClick"
        @handleEvent="handleEvent"
        label-width="120px"
      />

      <template v-if="form.chargeProducts.length > 0">
        <div style="padding: 10px 0; margin: -15px 0 -5px 0"><el-divider /></div>
        <el-form class="elm-form chargeForm" label-width="120px" :model="form">
          <el-form-item label="收费项" required prop="a" />
          <template v-for="(item, index) in form.chargeProducts">
            <template v-if="item.feeRuleId !== '5'">
              <template v-if="item.isEnergy">
                <el-form-item :key="`${item.id}${item.subMeterNo}`" :prop="`chargeProducts[${index}].amountNew`">
                  <template slot="label">
                    <el-checkbox style="margin-right: 10px" @change="(val) => checkFeeItem(val, item)" v-if="!isDisabled" />
                    {{ item.name }}
                  </template>
                  <el-input type="text" disabled v-model="form.chargeProducts[index].amountNew" />
                  <el-button type="primary" style="margin-left: 10px" @click="adjustMeter(item)">调整读数</el-button>
                  <div v-if="item.subMeterNo" style="font-size: 12px; color: #aaa; line-height: 2"
                    >仪表号：{{ item.subMeterNo }}</div
                  >
                </el-form-item>
              </template>
              <template v-else-if="!item.isEnergy">
                <el-form-item :key="item.id" :prop="`chargeProducts[${index}]`">
                  <template slot="label">
                    <el-checkbox style="margin-right: 10px" @change="(val) => checkFeeItem(val, item)" v-if="!isDisabled" />
                    {{ item.name }}
                  </template>
                  <el-input
                    :value="form.chargeProducts[index].amountNew"
                    v-inputLimit="{ limit: 2, type: '+' }"
                    @input="
                      (val) => {
                        if (!(val > 100000000)) $set(form.chargeProducts[index], 'amountNew', val);
                      }
                    "
                    :disabled="isDisabled || form.chargeProducts[index].autoRatio"
                  />
                  <div style="margin-top: 5px">
                    <el-checkbox
                      v-if="!isDisabled"
                      style="margin-left: 8px"
                      v-model="form.chargeProducts[index].autoRatio"
                      @change="(v) => proportionalCal(v, index)"
                    >
                      <span>按实际天数计算</span>
                      <span style="font-size: 12px"
                        >（全月金额：<span style="color: #2d73da">{{ item.amount }}元 / 月</span>）</span
                      >
                    </el-checkbox>
                  </div>
                </el-form-item>
              </template>
            </template>
          </template>
        </el-form>
      </template>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleClick('save')" :disabled="form.chargeProducts.length === 0" v-preventReClick
          >生成应收</el-button
        >
        <el-button @click="handleClick('cancel')">取消</el-button>
      </span>
    </el-dialog>
    <dialog-meter v-if="dialogMeterShow" v-model="dialogMeterShow" :update-row="uData" :meterData.sync="meterData" />
  </div>
</template>

<script lang="jsx">
  import { Loading } from 'element-ui';
  import { mapActions } from 'vuex';
  import { formatTime, formatPrice } from '@/utils/util';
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
        listTypeInfo: {},
        form: {
          startTime: formatTime(new Date(new Date().getFullYear(), new Date().getMonth(), 1), '{y}-{m}-{d}'),
          endTime: formatTime(new Date(), '{y}-{m}-{d}'),
          chargeProducts: [],
        },
        formData: {
          ref: null,
          rules: {},
          fieldList: {
            'generate-receivables': [
              {
                label: '计费对象',
                value: 'chargeObjectName',
                type: 'input',
                required: true,
                el: {
                  disabled: true,
                },
              },
              {
                label: '起始日期',
                value: 'startTime',
                type: 'date',
                required: true,
                el: {
                  'value-format': 'yyyy-MM-dd',
                  disabled: true,
                },
              },
              {
                label: '终止日期',
                value: 'endTime',
                type: 'date',
                event: 'endTime',
                required: true,
                el: {
                  'value-format': 'yyyy-MM-dd',
                  'picker-options': {
                    disabledDate: (time) => {
                      return (
                        new Date(time).getFullYear() !== new Date(this.form.startTime).getFullYear() ||
                        new Date(time).getMonth() !== new Date(this.form.startTime).getMonth()
                      );
                    },
                  },
                },
              },
            ],
            recoil: [
              {
                label: '计费对象',
                value: 'chargeObjectName',
                type: 'input',
                required: true,
                el: {
                  disabled: true,
                },
              },
              {
                label: '应收月份',
                value: 'receivableMonth',
                type: 'date',
                required: true,
                el: {
                  type: 'month',
                  'value-format': 'yyyy-MM-dd',
                  disabled: true,
                },
              },
            ],
          },
        },
      };
    },
    watch: {
      meterData(curItem) {
        const curIndex = this.form.chargeProducts.findIndex(
          (item) => `${curItem.id}${curItem.subMeterNo}` === `${item.id}${item.subMeterNo}`
        );
        this.form.chargeProducts[curIndex] = {
          ...this.form.chargeProducts[curIndex],
          ...curItem,
        };
      },
    },
    computed: {
      isDisabled() {
        return this.updateRow.dialogAction === 'recoil';
      },
    },
    created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
      };
      this.handleEvent('endTime', this.form.endTime);
      switch (this.updateRow.dialogAction) {
        case 'generate-receivables':
          this.dialogTitle = '手动生成应收';
          break;
        case 'recoil':
          this.dialogTitle = '重新生成应收';
          break;
        default:
          break;
      }
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      proportionalCal(val, index) {
        if (val) {
          const periodStartDate = new Date(this.form.chargeProducts[index].periodStartDate || this.form.startTime);
          const endTime = new Date(this.form.endTime);
          const startTime = new Date(this.form.startTime);
          const days = new Date(startTime.getFullYear(), startTime.getMonth() + 1, 0).getDate();
          const dayNum =
            endTime.getFullYear() === periodStartDate.getFullYear() && endTime.getMonth() === periodStartDate.getMonth()
              ? Number(endTime.getDate() - periodStartDate.getDate() + 1)
              : 0;
          this.form.chargeProducts[index].amountNew =
            dayNum < 0 ? 0 : formatPrice((this.form.chargeProducts[index].amount * dayNum) / days, 2);
        } else {
          this.form.chargeProducts[index].amountNew = this.form.chargeProducts[index].amount;
        }
      },
      checkFeeItem(val, item) {
        val
          ? this.checkList.push(`${item.id}${item.subMeterNo}`)
          : this.checkList.splice(
              this.checkList.findIndex((i) => `${i.id}${i.subMeterNo}` === `${item.id}${item.subMeterNo}`),
              1
            );
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid && !this.isDisabled && this.checkList.length === 0) {
                this.$message.warning('请选择收费项');
              } else if (valid) {
                const loading = Loading.service({
                  lock: true,
                  text: '处理中，请稍等',
                  background: 'rgba(0, 0, 0, 0)',
                  fullscreen: true,
                });
                try {
                  const { projectId, chargeObjectId, chargeObjectName, chargeObjectType, endTime, startTime, receivableMonth } =
                    this.form;
                  await fetch(
                    {
                      projectId,
                      chargeObjectId,
                      chargeObjectName,
                      chargeObjectType,
                      endTime: !this.isDisabled ? endTime : '',
                      startTime,
                      receivableMonth: this.isDisabled ? receivableMonth : '',
                      chargeProducts: this.isDisabled
                        ? this.form.chargeProducts
                        : this.checkList.map((item) => {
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
                            };
                          }),
                    },
                    this.isDisabled ? 'wholeCreate' : 'sectionCreate'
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
      async handleEvent(ev, val) {
        switch (ev) {
          case 'endTime':
            if (val) {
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
                    amountNew: this.isDisabled
                      ? this.form.chargeProducts.length > 0 && this.form.chargeProducts[index].amountNew
                        ? this.form.chargeProducts[index].amountNew
                        : amount
                      : item.isEnergy
                      ? 0
                      : this.form.chargeProducts.length > 0 && this.form.chargeProducts[index].amountNew
                      ? this.form.chargeProducts[index].amountNew
                      : amount,
                    currentPeriodReadingNew: currentPeriodReading,
                    usageNew: usage,
                    subMeterNo: item.subMeterNo ?? '',
                  };
                });
              }
            }
            break;
          default:
            break;
        }
      },
      adjustMeter(item) {
        if (!this.isDisabled && !this.checkList.includes(`${item.id}${item.subMeterNo}`)) {
          this.$message.warning('请先勾选收费项');
        } else {
          this.dialogMeterShow = true;
          this.uData = {
            ...this.form,
            ...this.updateRow,
            ...item,
            currentPeriodReadingNew: '',
            amountNew: '',
            usageNew: '',
            isDisabled: this.isDisabled,
          };
        }
      },
    },
  };
</script>
<style scoped>
  ::v-deep .el-dialog__footer {
    margin: 0;
  }
  ::v-deep .elm-form.chargeForm .el-form-item__content .el-input {
    width: 240px;
  }
  ::v-deep .el-checkbox__input.is-checked + .el-checkbox__label {
    color: #606266;
  }
</style>
