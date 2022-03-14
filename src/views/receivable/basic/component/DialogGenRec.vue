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
      <div style="padding: 10px 0; margin: -15px 0 -5px 0"><el-divider /></div>
      <el-form class="elm-form chargeForm" label-width="120px">
        <el-form-item label="收费项" required />
        <el-form-item>
          <template slot="label"> <el-checkbox style="margin-right: 10px" />物业费 </template>
          <el-input type="text" />
          <el-checkbox style="margin-left: 8px">按比例生成</el-checkbox>
          <div style="margin-top: 5px">全月金额：<span style="color: #2d73da">200元 / 月</span></div>
        </el-form-item>
        <el-form-item>
          <template slot="label"> <el-checkbox style="margin-right: 10px" />水费 </template>
          <el-input type="text" disabled />
          <el-button type="primary" style="margin-left: 10px" @click="adjustMeter('水费')">调整读数</el-button>
        </el-form-item>
        <el-form-item>
          <template slot="label"> <el-checkbox style="margin-right: 10px" />电费 </template>
          <el-input type="text" disabled />
          <el-button type="primary" style="margin-left: 10px" @click="adjustMeter('电费')">调整读数</el-button>
        </el-form-item>
        <el-form-item>
          <template slot="label"> <el-checkbox style="margin-right: 10px" />垃圾处理费 </template>
          <el-input type="text" />
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleClick('save')">生成应收</el-button>
        <el-button @click="handleClick('cancel')">取消</el-button>
      </span>
    </el-dialog>
    <dialog-meter v-if="dialogMeterShow" v-model="dialogMeterShow" :update-row="uData" :meterData.sync="meterData" />
  </div>
</template>

<script lang="jsx">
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
        dialogMeterShow: false,
        uData: {},
        meterData: {},
        dialogVisible: true,
        listTypeInfo: {},
        form: {
          aa: '2022-03',
        },
        formData: {
          ref: null,
          rules: {},
          fieldList: {
            'generate-receivables': [
              {
                label: '收费对象',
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
                  'picker-options': {
                    disabledDate: (time) => {
                      return (
                        new Date(time).getFullYear() !== new Date(this.form.aa).getFullYear() ||
                        new Date(time).getMonth() !== new Date(this.form.aa).getMonth()
                      );
                    },
                  },
                },
              },
            ],
            recoil: [
              {
                label: '收费对象',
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
                  disabled: true,
                },
              },
            ],
          },
        },
      };
    },
    watch: {
      meterData(val) {
        console.log(val);
      },
    },
    computed: {
      dialogTitle() {
        let title = '';
        switch (this.updateRow.dialogAction) {
          case 'generate-receivables':
            title = '手动生成应收';
            break;
          case 'recoil':
            title = '重新生成应收';
            break;
          default:
            break;
        }
        return title;
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
      };
    },
    methods: {
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                // await this.handleUpdate({
                //   params: {
                //     ...this.form,
                //     receivableId: this.updateRow.id,
                //   },
                // });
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
      async handleEvent(ev, val) {
        switch (ev) {
          case 'endTime':
            console.log(val);
            await fetch(this.form, 'detailFeeList');
            break;
          default:
            break;
        }
      },
      adjustMeter(dialogAction) {
        this.dialogMeterShow = true;
        this.uData = {
          ...this.updateRow,
          dialogAction,
        };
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
