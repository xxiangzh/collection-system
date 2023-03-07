<template>
  <el-dialog :title="dialogTitle" lock-scroll class="normal-dialog" :visible.sync="dialogVisible" width="600px">
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      label-width="130px"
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

  const NewDATE = {};
  for (let i = 1; i < 28; i++) {
    NewDATE[i] = {
      label: `${i}日`,
      value: `${i}`,
    };
  }
  NewDATE.L = {
    label: `月底最后一天`,
    value: 'L',
  };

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
        return this.dialogRow.isEdit ? '修改违约金配置' : '新增违约金配置';
      },
    },
    data() {
      return {
        formData: {
          ref: null,
          rules: {},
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
          baseType: '', // 违约金基数类型
          settleType: '', // 违约金结算周期
        },
        listTypeInfo: {
          startPeriodTypeList: [],
          startMonthList: [],
          startDateList: NewDATE,
          baseTypeList: [],
          settleTypeList: [],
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
                    },
                    immediate: false,
                  });
                } else {
                  await this.handleSave({
                    params: {
                      ...this.form,
                      startMonthPeriodType: this.dialogRow.startMonthPeriodType,
                    },
                    immediate: false,
                  });
                }
                this.dialogVisible = false;
                this.$emit('updateTable');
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
</style>
