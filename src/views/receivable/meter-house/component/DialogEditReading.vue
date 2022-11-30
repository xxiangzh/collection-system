<template>
  <el-dialog
    :title="dialogTitle"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="480px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      label-width="130px"
    />
    <span slot="footer">
      <el-button type="primary" @click="handleClick('save')">确定</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { sendThis, isOverCost, adjustMeter } from '../service/interactors';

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
        return this.updateRow.type === 'editReading' ? '修改上期读数' : '读数调整';
      },
    },
    data() {
      return {
        dialogVisible: true,
        form: {
          projectName: '',
          buildUnitName: '',
          roomNo: '',
          productName: '',
          priorPeriodReading: undefined,
          priorPeriodReadingNew: undefined,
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
              label: '楼栋单元',
              value: 'buildUnitName',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            {
              label: '房间号',
              value: 'roomNo',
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
                precision: 0,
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
                precision: 0,
                min: 0,
                controls: false,
                placeholder: '请输入本期读数',
                disabled: true,
              },
            },
            {
              label: `修改后${this.updateRow.type === 'editReading' ? '上期' : '本期'}读数`,
              value: 'priorPeriodReadingNew',
              type: 'inputNumber',
              required: true,
              el: {
                precision: 0,
                min: 0,
                controls: false,
                placeholder: `请输入修改后${this.updateRow.type === 'editReading' ? '上期' : '本期'}读数`,
              },
            },
          ],
        },
      };
    },

    created() {
      this.form = { ...this.form, ...this.updateRow };
      sendThis(this);
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      ...mapActions('updates', ['updateData']),

      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                const { costWarnThreshold, currentPeriodReading, priorPeriodReadingNew } = this.form;
                if (this.updateRow.type === 'editReading') {
                  const overCostNum = this.Big(currentPeriodReading)
                    .minus(priorPeriodReadingNew)
                    .minus(costWarnThreshold)
                    .toNumber();
                  isOverCost(overCostNum, costWarnThreshold, () =>
                    this.updateData({ params: { dataItemList: [{ ...this.form, priorPeriodReading: priorPeriodReadingNew }] } })
                  );
                } else {
                  try {
                    await adjustMeter({ ...this.form, currentPeriodReading: priorPeriodReadingNew });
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
