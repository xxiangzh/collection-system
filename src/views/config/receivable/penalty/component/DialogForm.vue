<template>
  <el-dialog :title="dialogTitle" lock-scroll class="normal-dialog form-dialog" :visible.sync="dialogVisible" width="660px">
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      label-width="125px"
      @handleEvent="handleEvent"
    >
      <template v-slot:form-startMonth>
        <div class="meter_month">
          <el-input v-model="startMonthPeriodType" disabled></el-input>
          <el-select v-model="form.startMonth" placeholder="请选择起计月份" class="mr_10">
            <el-option v-for="item in listTypeInfo.startMonthList" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </div>
      </template>
      <template #form-deductionFlag>
        <div>
          <el-radio-group v-model="deductionFlag">
            <el-radio v-for="(i, index) in listTypeInfo.orList" :key="index" :label="i.value">{{ i.label }}</el-radio>
          </el-radio-group>
          <!-- 编辑 && 本月违约金已生成 && 切换了 -->
          <span
            v-if="dialogRow.isEdit && dialogRow.penalCreateFlag && Boolean(form.deductionFlag) !== Boolean(form.changeFlag)"
            class="change-tip ml-30"
            >此次修改下个月1日零点生效，本月仍为'{{ listTypeInfo.orList[form.deductionFlag || false].label }}'状态</span
          >
          <div class="deduction-tip mt-10">
            <svg-icon name="warning" size="14" class="mr-5"></svg-icon>
            <span>此规则适用于收费时全缴清所选收费项欠费的用户</span>
          </div>
        </div>
      </template>
    </elm-form>
    <span slot="footer">
      <el-button type="primary" @click="handleClick('save')">确定</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import { FIELD_LIST } from '../constant/dialogFields.js';
  import { useProject } from '@/hooks/event/useProject';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { NewDATE, OR } from '@/enums/commonEnum';

  export default {
    props: {
      showDialog: {
        type: Boolean,
        default: false,
      },
      dialogRow: {
        type: Object,
        default: null,
      },
      isShowDeductionFlag: Boolean,
    },
    computed: {
      dialogVisible: {
        get() {
          return this.showDialog;
        },
        set(val) {
          this.$emit('update:showDialog', val);
        },
      },
      dialogTitle() {
        return this.dialogRow.isEdit ? '修改违约金配置' : '新建违约金配置';
      },
      /**
       * 是否减免本月违约金
       * 新增时立即生效，修改时需要判断本月违约金是否生成，如已生成，配置下月1日零点开始生效，如未生成，配置即刻生效
       * 新增使用字段/当前正在生效字段：deductionFlag
       * 编辑使用字段：changeFlag
       */
      deductionFlag: {
        get() {
          if (this.dialogRow.isEdit) {
            return this.form.changeFlag ?? this.form.deductionFlag ?? false;
          }
          return this.form.deductionFlag ?? false;
        },
        set(val) {
          this.$set(this.form, this.dialogRow.isEdit ? 'changeFlag' : 'deductionFlag', val);
        },
      },
      reallyIsShowDeductionFlag() {
        return this.isShowDeductionFlag && this.form.settleType === 'DAY';
      },
    },
    watch: {
      reallyIsShowDeductionFlag: {
        handler(val) {
          this.$findItem(this.formData.fieldList, 'deductionFlag').show = val;
        },
      },
      immediate: true,
    },
    data() {
      return {
        formData: {
          ref: null,
          rules: {
            deductionFlag: [
              {
                required: true,
                validator: (rule, value, callback) => {
                  if (this.deductionFlag == null) {
                    return callback(new Error('请选择是否减免本月违约金'));
                  }
                  callback();
                },
                trigger: 'change',
              },
            ],
          },
          fieldList: FIELD_LIST,
        },
        startMonthPeriodType: '', // 起计月份的周期类型
        startMonthPeriodTypeList: [],
        form: {
          projectId: '',
          projectName: '',
          startPeriodType: '', // 起计周期
          startMonth: '', // 起计月份
          startDate: '', // 起计日期
          baseType: 'CUMARREARS', // 违约金基数类型
          settleType: '', // 违约金结算周期
        },
        listTypeInfo: {
          startPeriodTypeList: [],
          startMonthList: [],
          startDateList: NewDATE,
          baseTypeList: [],
          settleTypeList: [],
          orList: OR,
        },
      };
    },
    async created() {
      const { projectId, projectName } = await useProject();
      this.form.projectName = projectName;
      this.form.projectId = projectId;

      // 起计周期列表
      this.listTypeInfo.startPeriodTypeList = this.dealDictionary(await useDictionary('STARTPERIODTYPE'));

      // 起计月份的周期类型的值
      this.startMonthPeriodTypeList = this.dealDictionary(await useDictionary('PENALCPERIOD'));
      const monthPeriodTypeVal = this.dialogRow.startMonthPeriodType || '';
      const monthPeriodTypeItem =
        this.startMonthPeriodTypeList.find((item) => {
          return item.value === monthPeriodTypeVal;
        }) || {};
      this.startMonthPeriodType = monthPeriodTypeItem?.label || '';
      // 起计月份
      const delayStartMonthList = await this.getSelectData({
        apiName: 'penalGenerateMonth',
        format: false,
      });
      const startMonthItem = delayStartMonthList[monthPeriodTypeItem.value];
      this.listTypeInfo.startMonthList = [];
      for (const key in startMonthItem) {
        if (Object.prototype.hasOwnProperty.call(startMonthItem, key)) {
          this.listTypeInfo.startMonthList.push({ label: startMonthItem[key], value: key });
        }
      }
      // 违约金基数类型
      this.listTypeInfo.baseTypeList = this.dealDictionary(await useDictionary('PENALBASETYPE'));
      // 违约金结算周期
      this.listTypeInfo.settleTypeList = this.dealDictionary(await useDictionary('RENALSETTLEPERIOD'));
      if (this.dialogRow?.isEdit) {
        this.form = { ...this.dialogRow };
      }

      this.handleEvent('settleType');
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('saves', {
        handleSave: 'saveData',
      }),
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      dealDictionary(obj) {
        const result = [];
        for (const key in obj) {
          if (Object.prototype.hasOwnProperty.call(obj, key)) {
            result.push(obj[key]);
          }
        }
        return result;
      },
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                if (this.dialogRow?.isEdit) {
                  await this.handleUpdate({
                    params: {
                      ...this.form,
                      id: this.dialogRow.id,
                      changeFlag: this.reallyIsShowDeductionFlag ? this.form.changeFlag : false,
                      deductionFlag: this.reallyIsShowDeductionFlag
                        ? this.dialogRow.penalCreateFlag
                          ? this.form.deductionFlag
                          : this.form.changeFlag
                        : false,
                    },
                    immediate: false,
                  });
                } else {
                  await this.handleSave({
                    params: {
                      ...this.form,
                      startMonthPeriodType: this.dialogRow.startMonthPeriodType,
                      deductionFlag: this.reallyIsShowDeductionFlag ? this.form.deductionFlag : null,
                    },
                    immediate: false,
                  });
                }
                setTimeout(() => {
                  this.dialogVisible = false;
                  this.$emit('updateTable');
                }, 0);
              }
            });
            break;
          case 'cancel':
            this.formData.ref.resetFields();
            this.dialogVisible = false;
            break;
          default:
            break;
        }
      },
      confirmClick() {},
      handleEvent(ev) {
        switch (ev) {
          case 'settleType':
            // 新增时`是否减免本月违约金`默认为是
            if (this.reallyIsShowDeductionFlag && !this.dialogRow?.isEdit) {
              this.$set(this.form, 'deductionFlag', true);
            }
            break;

          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  .meter_month {
    display: flex;
    .mr_10 {
      margin-left: 10px;
    }
  }
  ::v-deep.elm-form .el-form-item__content .el-input--small,
  ::v-deep.elm-form .el-form-item__content .el-select--small {
    width: 100%;
  }
  .deduction-tip {
    height: 24px;
    line-height: 24px;
    background: #f3f6fb;
    padding: 0 10px;
    color: #666;
    font-size: 13px;
    .el-icon-warning {
      color: #2d73da;
    }
  }
  .change-tip {
    display: inline-block;
    position: relative;
    height: 24px;
    line-height: 24px;
    background: #fff9f9;
    border: 1px solid rgba(245, 80, 33, 0.5);
    border-radius: 2px;
    font-size: 13px;
    padding: 0 8px;
    &::before,
    &::after {
      content: '';
      width: 0;
      height: 0;
      border: 6px solid transparent;
      position: absolute;
      bottom: 50%;
      right: 100%;
      border-right-color: rgba(245, 80, 33, 0.5);
      transform: translate(0, 50%);
    }
    &::after {
      border-right-color: #fff;
      transform: translate(2px, 50%);
    }
  }
</style>
