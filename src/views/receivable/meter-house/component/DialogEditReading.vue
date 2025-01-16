<template>
  <el-dialog
    :title="dialogTitle"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    :width="!isSubMeter ? '450px' : '1100px'"
  >
    <ApproveAlert :code="'HOUSE_METER_READING_UPDATEV2'"></ApproveAlert>
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :label-width="!isSubMeter ? '130px' : '110px'"
      @handleEvent="handleEvent"
      v-loading="isLoading"
      :disabled="disabled"
    >
      <template v-slot:form-meterList>
        <elm-table border :columns="meterListColumns" :data="form.meterList" max-height="336" />
      </template>
    </elm-form>
    <span slot="footer" v-if="!disabled">
      <el-button type="primary" @click="handleClick('save')" :disabled="isLoading">确定</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { deepClone } from '@/utils/util';
  import { sendThis, isOverCost, adjustMeter, getSubMeterList, calProductAmount } from '../service/interactors';
  import { Precision } from '@/enums/commonEnum';

  export default {
    name: 'DialogEditReading',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    computed: {
      dialogTitle() {
        return this.updateRow.type === 'editReading'
          ? '修改上期读数'
          : this.updateRow.type === 'adjustMeterPeriod'
          ? '上期读数调整'
          : '本期读数调整';
      },
      isSubMeter() {
        // 是否分表
        return this.form.meterList.length > 1;
      },
      disabled() {
        return this.updateRow?.detail;
      },
    },
    data() {
      return {
        isLoading: false,
        dialogVisible: true,
        form: {
          projectName: '',
          buildingName: '',
          roomNo: '',
          productName: '',
          priorPeriodReading: undefined,
          priorPeriodReadingNew: undefined,
          meterList: [],
        },
        formData: {
          ref: null,
          rules: {},
          fieldList: [
            {
              label: '物业项目',
              value: 'projectName',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            {
              label: '计费对象类型',
              value: 'objType',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            {
              label: '楼栋单元',
              value: 'buildingName',
              type: 'input',
              show: true,
              el: {
                disabled: true,
              },
            },
            {
              label: '房间号',
              value: 'roomNo',
              type: 'input',
              show: true,
              el: {
                disabled: true,
              },
            },
            {
              label: '公区名称',
              value: 'chargeObjectName',
              type: 'input',
              show: false,
              el: {
                disabled: true,
              },
            },
            {
              label: '客户名称',
              value: 'customerName',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            {
              label: '收费项',
              value: 'productName',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            {
              label: '上期读数',
              value: 'priorPeriodReading',
              type: 'inputNumber',
              required: true,
              el: {
                precision: Precision.Reading,
                min: 0,
                controls: false,
                placeholder: '请输入上期读数',
                disabled: true,
              },
            },
            {
              label: '本期读数',
              value: 'currentPeriodReading',
              type: 'inputNumber',
              required: true,
              el: {
                precision: Precision.Reading,
                min: 0,
                controls: false,
                placeholder: '请输入本期读数',
                disabled: true,
              },
            },
            {
              label: `修改后${
                this.updateRow.type === 'editReading' || this.updateRow.type === 'adjustMeterPeriod' ? '上期' : '本期'
              }读数`,
              value: 'priorPeriodReadingNew',
              type: 'inputNumber',
              event: 'priorPeriodReadingNew',
              required: true,
              el: {
                precision: Precision.Reading,
                min: 0,
                controls: false,
                placeholder: `请输入修改后${
                  this.updateRow.type === 'editReading' || this.updateRow.type === 'adjustMeterPeriod' ? '上期' : '本期'
                }读数`,
              },
            },
            {
              label: '用量',
              value: 'currentPeriodUsage',
              type: 'inputNumber',
              el: {
                precision: Precision.Reading,
                min: 0,
                controls: false,
                disabled: true,
              },
            },
            {
              label: '仪表',
              value: 'meterList',
              type: 'slot',
              required: true,
              show: false,
            },
          ],
        },
        meterListColumns: [
          {
            label: '仪表名称',
            prop: 'subMeterName',
            showOverflowTooltip: true,
          },
          {
            label: '仪表号',
            prop: 'subMeterNo',
            showOverflowTooltip: true,
          },
          {
            label: '上期读数',
            prop: 'priorPeriodReading',
            showOverflowTooltip: true,
          },
          {
            label: '本期读数',
            prop: 'currentPeriodReading',
            showOverflowTooltip: true,
          },
          {
            label: `修改后${
              this.updateRow.type === 'editReading' || this.updateRow.type === 'adjustMeterPeriod' ? '上期' : '本期'
            }读数`,
            prop: 'priorPeriodReadingNew',
            minWidth: 100,
            showOverflowTooltip: true,
            render: (h, { row, column }) => (
              <el-input-number
                v-model={row[column.property]}
                controls={false}
                clearable={true}
                precision={Precision.Reading}
                style={{ width: '100%' }}
                min={
                  this.updateRow.type === 'adjustMeterCurrent' && (row[column.property] || row[column.property] === 0)
                    ? Number(row.priorPeriodReading)
                    : -Infinity
                }
                max={
                  this.updateRow.type === 'editReading' ||
                  (this.updateRow.type === 'adjustMeterPeriod' && (row[column.property] || row[column.property] === 0))
                    ? Number(row.currentPeriodReading)
                    : Infinity
                }
                on-change={() => {
                  this.updateCurrentPeriodUsage(row);
                }}
              />
            ),
          },
          {
            label: '用量',
            prop: 'currentPeriodUsage',
            showOverflowTooltip: true,
          },
          {
            label: '金额',
            prop: 'amount',
            showOverflowTooltip: true,
          },
          {
            label: '应收金额',
            prop: 'receivableAmount',
            showOverflowTooltip: true,
          },
        ],
      };
    },

    async created() {
      this.isLoading = true;
      this.form.objType = this.updateRow.publicArea ? '公区' : '房屋';
      this.form = { ...this.form, ...this.updateRow };
      sendThis(this);

      const meterList = await getSubMeterList(this.form);
      this.form.meterList = await Promise.all(
        meterList.map(async (i) => {
          const amount = await calProductAmount({ ...this.form, ...i });
          return {
            ...i,
            amount,
            receivableAmount: amount,
          };
        })
      );

      // 根据是否有分表，展示对应内容
      this.formData.fieldList.forEach((item) => {
        if (['priorPeriodReading', 'currentPeriodReading', 'priorPeriodReadingNew'].includes(item.value)) {
          item.show = !this.isSubMeter;
        }
        if (['meterList'].includes(item.value)) {
          item.show = this.isSubMeter;
        }
        if (['buildingName', 'roomNo'].includes(item.value)) {
          item.show = !this.updateRow.publicArea;
        }
        if (['chargeObjectName'].includes(item.value)) {
          item.show = this.updateRow.publicArea;
        }
      });
      this.isLoading = false;
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      ...mapActions('updates', ['updateData']),

      async handleEvent(ev) {
        switch (ev) {
          case 'priorPeriodReadingNew':
            this.updateCurrentPeriodUsage(this.form);
            break;
          default:
            break;
        }
      },

      async updateCurrentPeriodUsage(data) {
        const { currentPeriodReading, priorPeriodReading, priorPeriodReadingNew, magnification } = data;
        const current =
          this.updateRow.type === 'adjustMeterCurrent' && priorPeriodReadingNew != null && priorPeriodReadingNew !== ''
            ? priorPeriodReadingNew
            : currentPeriodReading;
        const prior =
          (this.updateRow.type === 'editReading' || this.updateRow.type === 'adjustMeterPeriod') &&
          priorPeriodReadingNew != null &&
          priorPeriodReadingNew !== ''
            ? priorPeriodReadingNew
            : priorPeriodReading;
        const currentPeriodUsage = this.Big(current).minus(prior).times(magnification).toNumber();
        data.currentPeriodUsage = currentPeriodUsage > 0 ? currentPeriodUsage : 0;
        data.amount = await calProductAmount({ ...this.form, ...data, currentPeriodReading: current, priorPeriodReading: prior });
        data.receivableAmount = data.amount;
      },

      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                const filterMeterList = this.form.meterList.filter(
                  (i) => i.priorPeriodReadingNew || i.priorPeriodReadingNew === 0
                );
                if (this.isSubMeter && filterMeterList.length === 0) {
                  this.$message.error('至少输入一个修改读数');
                  return;
                }
                const noMeterListForm = deepClone(this.form);
                delete noMeterListForm.meterList;
                const { costWarnThreshold, currentPeriodReading, priorPeriodReadingNew } = this.form;
                const paramsList = this.isSubMeter
                  ? filterMeterList.map((i) => ({
                      ...noMeterListForm,
                      ...i,
                    }))
                  : [noMeterListForm];
                if (this.updateRow.type === 'editReading') {
                  const overCostNum =
                    !this.isSubMeter &&
                    this.Big(currentPeriodReading).minus(priorPeriodReadingNew).minus(costWarnThreshold).toNumber();
                  isOverCost(
                    overCostNum,
                    costWarnThreshold,
                    () =>
                      this.updateData({
                        params: { dataItemList: paramsList.map((i) => ({ ...i, priorPeriodReading: i.priorPeriodReadingNew })) },
                      }),
                    !this.isSubMeter
                  );
                } else {
                  try {
                    await adjustMeter({
                      dataItemList: paramsList.map((i) => ({
                        ...i,
                        [this.updateRow.type === 'adjustMeterPeriod' ? 'priorPeriodReading' : 'currentPeriodReading']:
                          i.priorPeriodReadingNew,
                      })),
                    });
                    this.$message.success('提交成功');
                    this.handleClick('cancel');
                    await this.getTableData();
                  } catch (error) {
                    console.log(error);
                  }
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
    },
  };
</script>
