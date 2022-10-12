<template>
  <el-dialog
    title="修改上期读数"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="450px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      label-width="110px"
    />
    <span slot="footer">
      <el-button type="primary" @click="handleClick('save')">确定</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { sendThis, isOverCost } from '../service/interactors';

  export default {
    name: 'DialogEditReading',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      const currentPeriodReading = (rule, value, callback) => {
        if (value < this.form.priorPeriodReading) {
          callback(new Error('修改后读数要大于上期读数!'));
        } else {
          callback();
        }
      };
      return {
        dialogVisible: true,
        form: {
          projectName: '',
          buildUnitName: '',
          roomNo: '',
          productName: '',
          priorPeriodReading: undefined,
          currentPeriodReading: undefined,
        },
        formData: {
          ref: null,
          rules: {
            currentPeriodReading: [{ validator: currentPeriodReading, trigger: 'blur' }],
          },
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
              event: 'priorPeriodReading',
              required: true,
              el: {
                precision: 2,
                min: 0,
                controls: false,
                placeholder: '请输入上期读数',
                disabled: true,
              },
            },
            {
              label: '修改后读数',
              value: 'currentPeriodReading',
              type: 'inputNumber',
              event: 'currentPeriodReading',
              required: true,
              el: {
                precision: 2,
                min: 0,
                controls: false,
                placeholder: '请输入修改后读数',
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
                const { costWarnThreshold, priorPeriodReading, currentPeriodReading } = this.form;
                const overCostNum = this.Big(currentPeriodReading).minus(priorPeriodReading).minus(costWarnThreshold).toNumber();
                isOverCost(overCostNum, costWarnThreshold, () => this.updateData({ params: this.form }));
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
