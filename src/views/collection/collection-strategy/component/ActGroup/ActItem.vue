<template>
  <elm-form
    className="dialog-form"
    :ref-obj.sync="formData.ref"
    :data="formData.data"
    :field-list="formData.fieldList"
    :rules="formData.rules"
    :list-type-info="allListTypeInfo"
    label-width="110px"
    :disabled="disabled"
  >
    <template v-slot:form-crowdId>
      <el-select
        class="dialog-form__select"
        v-model="formData.data.crowdId"
        filterable
        placeholder="请选择催收人群"
        @change="(val) => handleEvent('crowdId', val)"
      >
        <el-option v-for="item in allListTypeInfo.crowdList" :key="item.id" :label="item.name" :value="item.id"> </el-option>
      </el-select>
      <el-button icon="el-icon-plus" type="primary" plain @click="goto({ code: 'TAGS', path: '/crowd-manage/list' })"
        >新建人群</el-button
      >
    </template>
    <template v-slot:form-conditions>
      <add-minus :value="formData.data.conditions" @add="handleAdd" @remove="handleRemove" :disabled="disabled">
        <template v-slot="{ row, index }">
          <div style="white-space: nowrap">
            <el-select
              class="dialog-form__input-shorter mr-10"
              v-if="index !== 0"
              v-model="row.conditionConnectOperator"
              filterable
              placeholder="请选择"
            >
              <el-option v-for="item in allListTypeInfo.connectList" :key="item.value" :label="item.label" :value="item.value">
              </el-option>
            </el-select>
            <el-select
              class="dialog-form__select"
              v-model="row.condition"
              filterable
              placeholder="请选择催收条件"
              @change="(val) => handleEvent('conditionChange', val, index)"
            >
              <el-option v-for="item in allListTypeInfo.conditionList" :key="item.value" :label="item.label" :value="item.value">
              </el-option>
            </el-select>
            <el-select class="dialog-form__input-short" v-model="row.operator" filterable placeholder="请选择关系">
              <el-option v-for="item in row.compareList" :key="item.value" :label="item.label" :value="item.value"> </el-option>
            </el-select>
            <el-input-number
              v-if="
                row.condition === 'CGAMT' || row.condition === 'PTAMT' || row.condition === 'CGMON' || row.condition === 'CZMON'
              "
              v-model="row.conditionValue"
              placeholder="请输入条件值"
              :controls="false"
              :precision="row.condition === 'CZMON' ? 0 : 2"
              :min="0"
              :data-tip="
                row.conditionValue == null || row.conditionValue === 1
                  ? '条件值为1时取当前月欠费'
                  : row.conditionValue === 0
                  ? '条件值0无效，条件值为1时取当前月欠费'
                  : ''
              "
              :class="{ czmon_tip: row.condition === 'CZMON' }"
            ></el-input-number>
            <el-input-number
              v-if="
                row.operator === 'BETWEEN' &&
                (row.condition === 'CGAMT' || row.condition === 'PTAMT' || row.condition === 'CGMON' || row.condition === 'CZMON')
              "
              v-model="row.conditionValue2"
              placeholder="请输入条件值"
              :controls="false"
              :precision="row.condition === 'CZMON' ? 0 : 2"
              :min="0"
            ></el-input-number>
            <el-date-picker
              v-if="row.condition === 'CEMON' || row.condition === 'CLMON'"
              v-model="row.conditionValue"
              type="month"
              value-format="yyyyMM"
              placeholder="请选择月"
            >
            </el-date-picker>
            <el-date-picker
              v-if="row.operator === 'BETWEEN' && (row.condition === 'CEMON' || row.condition === 'CLMON')"
              v-model="row.conditionValue2"
              type="month"
              value-format="yyyyMM"
              placeholder="请选择月"
            >
            </el-date-picker>
            <el-select
              v-if="row.condition === 'PTRSN' || row.condition === 'OWRS' || row.condition === 'RERS'"
              class="dialog-form__select-long"
              v-model="row.conditionValue"
              filterable
              multiple
              collapse-tags
              placeholder="请选择条件值"
            >
              <el-option v-for="item in row.valueList" :key="item.value" :label="item.label" :value="item.value"> </el-option>
            </el-select>
          </div>
        </template>
      </add-minus>
    </template>
    <template v-slot:form-collectionActionId>
      <el-select
        class="dialog-form__select"
        v-model="formData.data.collectionActionId"
        filterable
        placeholder="请选择催收行为"
        @change="(val) => handleEvent('collectionActionChange', val)"
      >
        <el-option v-for="item in allListTypeInfo.collectionActionList" :key="item.id" :label="item.name" :value="item.id">
        </el-option>
      </el-select>
      <el-form-item
        v-if="formData.data.collectionActionId === 1"
        prop="combineCode"
        :rules="{
          required: true,
          message: '请选择短信模板',
          trigger: 'change',
        }"
        style="display: inline-block; margin-bottom: 0"
      >
        <el-select
          class="dialog-form__select"
          v-model="formData.data.combineCode"
          filterable
          placeholder="请选择短信模板"
          @change="(val) => handleEvent('combineCodeChange', val)"
        >
          <el-option v-for="item in allListTypeInfo.templateList" :key="item.code" :label="item.name" :value="item.code">
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item
        v-if="formData.data.collectionActionCode === 'EXPRESS_DELIVERY_LAWYER_LETTER' && isConditionV1"
        prop="notGenType"
        :rules="{}"
        class="mt-15"
      >
        <el-radio-group v-model="formData.data.notGenType">
          <el-radio
            v-for="i in listTypeInfo.notGenTypeList"
            :key="i.value"
            :label="i.value"
            @click.native.prevent="handleEvent('notGenType', i.value)"
          >
            {{ i.label }}
            <el-form-item :ref="i.value" :prop="i.value" style="display: inline-block" :rules="notGenTypeRules(i.value)">
              <el-input
                v-model="formData.data[i.value]"
                :disabled="formData.data.notGenType !== i.value"
                style="width: 60px"
                v-inputLimit="{ limit: 0, type: '+', min: 0 }"
                @click.native.stop
              ></el-input>
            </el-form-item>
            月内不生成
          </el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item
        v-if="
          formData.data.collectionActionCode === 'HQ_POST_LAW_LETTER' ||
          formData.data.collectionActionCode === 'HQ_POST_URGE_LETTER'
        "
        prop="needConfirmFlag"
        :rules="{
          required: true,
          message: '邮寄请选择是否需要项目确认',
          trigger: 'change',
        }"
        style="display: inline-block; margin-bottom: 0"
      >
        <el-select
          class="dialog-form__select"
          v-model="formData.data.needConfirmFlag"
          filterable
          placeholder="邮寄请选择是否需要项目确认"
        >
          <el-option v-for="item in allListTypeInfo.orList" :key="item.value" :label="item.label" :value="item.value"></el-option>
        </el-select>
      </el-form-item>
    </template>
    <template v-slot:form-cyclePer>
      <el-input
        :disabled="formData.data.cycleUnit !== 'DAY'"
        type="number"
        min="1"
        class="dialog-form__select"
        v-model="formData.data.cyclePer"
        placeholder="请输入数量"
        clearable
      >
        <template slot="prefix">每</template>
      </el-input>
      <el-select
        class="dialog-form__select"
        v-model="formData.data.cycleUnit"
        filterable
        placeholder="请选择周期"
        @change="(val) => handleEvent('cycleChange', val)"
      >
        <el-option
          v-for="item in allListTypeInfo.cycleList"
          :key="item.value"
          :label="item.label"
          :value="item.value"
          :disabled="
            item.value === 'DAY' &&
            formData.data.collectionActionCode !== 'SMS' &&
            formData.data.collectionActionCode !== 'INTELLIGENT_CALL'
          "
        >
        </el-option>
      </el-select>
    </template>
    <template v-slot:form-time>
      <el-date-picker
        type="daterange"
        v-model="formData.data.time"
        start-placeholder="开始时间"
        end-placeholder="结束时间"
        value-format="yyyy-MM-dd"
      >
      </el-date-picker>
    </template>
    <template v-slot:form-executeTimeList>
      <el-time-picker v-model="executeTimeList" value-format="HH:mm:ss" class="dialog-form__input" placeholder="请选择执行时间">
      </el-time-picker>
    </template>
    <template v-slot:form-deadlineHour>
      <el-input
        placeholder="请输入"
        v-model="formData.data.deadlineHour"
        clearable
        style="width: 285px"
        v-inputLimit="{ limit: 0, type: '+' }"
      >
        <template slot="prepend">执行时间</template>
        <template slot="append">小时内发送</template>
      </el-input>
      <el-input
        placeholder="请输入"
        v-model="formData.data.deadlineHour"
        clearable
        style="width: 285px"
        v-inputLimit="{ limit: 0, type: '+' }"
      >
        <template slot="prepend">超过</template>
        <template slot="append">小时停止发送</template>
      </el-input>
    </template>
  </elm-form>
</template>

<script>
  import { mapActions } from 'vuex';
  import addMinus from '@/components/Add-minus/index.vue';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { deepClone } from '@/utils/util';
  import { NewDATE, week, OR } from '@/enums/commonEnum';
  import { goto } from '@/utils/goto';

  const monthDayList = [];
  for (let i = 1; i <= 12; i++) {
    const monthValue = `${i}`.padStart(2, 0);
    monthDayList.push({
      label: `${i}月`,
      value: monthValue,
      children: Object.values(NewDATE).map(({ label, value }) => {
        const dateValue = `${monthValue}-${value.includes('L') ? value : value.padStart(2, 0)}`;
        return {
          label,
          value: dateValue,
        };
      }),
    });
  }

  const typeCascaderField = {
    label: '执行日期',
    value: 'cycleDay',
    type: 'cascader',
    list: 'monthDayList',
    required: true,
    show: false,
    el: {
      separator: '',
      props: {
        children: 'children',
        label: 'label',
        value: 'value',
        emitPath: false,
      },
      'popper-class': 'monthDayList-popper',
      style: 'width:240px',
      clearable: true,
    },
  };

  const typeSelectField = {
    label: '执行日期',
    value: 'cycleDay',
    type: 'select',
    list: 'dateList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    show: false,
    el: {
      style: 'width:240px',
      clearable: true,
    },
  };

  const typeDateField = {
    label: '任务结束日期',
    value: 'taskEndTime',
    type: 'date',
    required: true,
    el: {
      style: 'width:240px',
      'value-format': 'yyyy-MM-dd',
      clearable: true,
    },
  };

  const conditionObj = {
    condition: '',
    conditionConnectOperator: '',
    operator: '',
    conditionValue: undefined,
    conditionValue2: undefined,
    compareList: [],
    valueList: [],
  };
  export default {
    components: {
      addMinus,
    },
    props: {
      itemData: {
        type: Object,
        default: () => ({}),
      },
      disabled: {
        type: Boolean,
        default: false,
      },
      initListTypeInfo: {
        type: Object,
        default: () => ({}),
      },
      isConditionV1: Boolean,
    },
    watch: {
      isConditionV1: {
        handler(val) {
          this.formData.fieldList.conditions.show = !!val;
          this.formData.fieldList.crowdId.show = !val;
        },
        immediate: true,
      },
    },
    data() {
      const validator = (rule, value, callback) => {
        for (let i = 0; i < value.length; i++) {
          const obj = value[i];
          i === 0 ? delete obj.conditionConnectOperator : null;
          obj.operator !== 'BETWEEN' ? delete obj.conditionValue2 : null;
          if (Object.values(obj).every((item) => item !== '')) {
            // 催收条件需完整填写可校验通过
            callback();
            return;
          }
        }
        callback('请填写完整的催收条件');
      };
      return {
        listTypeInfo: {
          dateList: NewDATE,
          weekList: week,
          monthDayList,
          notGenTypeList: [
            { label: '生成后', value: 'notGenMonthsAfterGen' },
            { label: '寄送后', value: 'notGenMonthsAfterExpress' },
          ],
          orList: OR,
        },
        formData: {
          ref: null,
          data: this.itemData,
          rules: {
            conditions: [{ required: true, validator, trigger: 'change' }],
            crowdId: [{ required: true, message: '请选择催收人群', trigger: 'change' }],
            collectionActionId: [{ required: true, message: '请选择催收行为', trigger: 'change' }],
            executeTimeList: [
              {
                validator: (rule, value, callback) => {
                  if (!value || !value.every((i) => !!i)) {
                    return callback('请选择执行时间');
                  }
                  callback();
                },
              },
            ],
            deadlineHour: [
              {
                validator: (rule, value, callback) => {
                  if (value != null && value !== '' && value < 3) {
                    return callback('发送期限最小值为 3');
                  }
                  callback();
                },
              },
            ],
            taskEndTime: [
              {
                validator: (rule, value, callback) => {
                  const { cycleUnit, cycleDay, collectionActionCode } = this.formData.data;
                  if (!value && collectionActionCode === 'SMS') {
                    return callback();
                  }
                  const reVal = (val) => {
                    if (cycleUnit === 'WEEK') {
                      return val === '1' ? '8' : val;
                    }
                    return val && `${val}`.replace('L-2', '29').replace('L-1', '30').replace('L', '31').replace('-', '.');
                  };
                  const isValid = (a, b) => {
                    if (!a || !b) return true;
                    return parseFloat(a) >= parseFloat(b);
                  };
                  if (!isValid(reVal(value), reVal(cycleDay))) {
                    return callback('任务结束日期需大于等于执行日期');
                  }
                  callback();
                },
              },
            ],
          },
          fieldList: {
            conditions: {
              label: '催收条件',
              value: 'conditions',
              type: 'slot',
              show: false,
            },
            crowdId: {
              label: '催收人群',
              value: 'crowdId',
              type: 'slot',
              show: true,
            },
            collectionActionId: {
              label: '催收行为',
              value: 'collectionActionId',
              type: 'slot',
            },
            cyclePer: {
              label: '行为周期',
              value: 'cyclePer',
              type: 'slot',
              required: false,
            },
            cycleDay: {
              label: '执行日期',
              value: 'cycleDay',
              type: 'select',
              list: 'dateList',
              required: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              show: false,
              el: {
                style: 'width:240px',
              },
            },
            taskEndTime: {
              label: '任务结束日期',
              value: 'taskEndTime',
              type: 'date',
              required: true,
              el: {
                style: 'width:240px',
                'value-format': 'yyyy-MM-dd',
                clearable: true,
              },
            },
            time: {
              label: '生效期限',
              value: 'time',
              type: 'slot',
              required: true,
            },
            executeTimeList: {
              label: '执行时间',
              value: 'executeTimeList',
              type: 'slot',
              required: true,
            },
            deadlineHour: {
              label: '发送期限',
              value: 'deadlineHour',
              type: 'slot',
              show: false,
            },
          },
        },
      };
    },
    computed: {
      executeTimeList: {
        get() {
          const { executeTimeList } = this.formData.data;
          return executeTimeList?.[0];
        },
        set(val) {
          this.$set(this.formData.data, 'executeTimeList', val ? [val] : null);
        },
      },
      allListTypeInfo() {
        return {
          ...this.initListTypeInfo,
          ...this.listTypeInfo,
        };
      },
    },
    async created() {
      await this.init();
      const { data } = this.formData;
      if (!data.conditions.length && this.isConditionV1) {
        this.handleAdd();
      } else {
        data.conditions.forEach((item, index) => {
          this.getCompareList(item.condition, index);
        });
        this.handleEvent('collectionActionChange', data.collectionActionId, undefined, true);
        this.handleEvent('cycleChange', data.cycleUnit, undefined, true);
      }
      this.$set(this.formData.data, 'notGenType', '');
      this.listTypeInfo.notGenTypeList.forEach((item) => {
        if (this.formData.data[item.value] != null) {
          this.$set(this.formData.data, 'notGenType', item.value);
        }
      });
      if (data.executeTimeList?.length > 1) {
        data.executeTimeList.splice(1);
      }
    },
    methods: {
      goto,
      ...mapActions('selects', ['getSelectData']),
      init() {},
      async handleEvent(evName, value, index, isInit) {
        switch (evName) {
          case 'crowdId':
            this.formData.data.crowdName = this.allListTypeInfo.crowdList.find((item) => item.id === value)?.name;
            break;
          case 'conditionChange':
            this.formData.data.conditions[index].operator = '';
            this.formData.data.conditions[index].conditionValue = undefined;
            this.getCompareList(value, index);
            break;
          case 'collectionActionChange':
            this.$set(
              this.formData.data,
              'collectionActionCode',
              this.allListTypeInfo.collectionActionList?.find((item) => item.id === value)?.code
            );
            if (value === 1) {
              if (!isInit) {
                this.formData.data.executeTimeList = null;
              }
              this.formData.fieldList.deadlineHour.show = true;
            } else {
              this.formData.data.combineCode = '';
              this.formData.fieldList.deadlineHour.show = false;
              this.formData.data.deadlineHour = null;
            }
            if (!isInit && this.formData.data.collectionActionCode !== 'EXPRESS_DELIVERY_LAWYER_LETTER') {
              this.formData.data.notGenType = '';
              this.listTypeInfo.notGenTypeList.forEach((item) => {
                this.formData.data[item.value] = null;
              });
            }
            if (
              !isInit &&
              this.formData.data.collectionActionCode !== 'HQ_POST_LAW_LETTER' &&
              this.formData.data.collectionActionCode !== 'HQ_POST_URGE_LETTER'
            ) {
              this.formData.data.needConfirmFlag = '';
            }
            if (
              !isInit &&
              this.formData.data.cycleUnit === 'DAY' &&
              this.formData.data.collectionActionCode !== 'SMS' &&
              this.formData.data.collectionActionCode !== 'INTELLIGENT_CALL'
            ) {
              this.formData.data.cycleUnit = '';
            }
            this.formData.fieldList.taskEndTime.required = this.formData.data.collectionActionCode !== 'SMS';
            this.$nextTick(() => {
              this.formData.ref.clearValidate();
            });
            break;
          case 'cycleChange':
            if (value === 'DAY') {
              this.formData.fieldList.cyclePer.required = true;
            } else {
              this.formData.fieldList.cyclePer.required = false;
              this.formData.data.cyclePer = '';
            }
            if (!isInit) {
              this.formData.data.cycleDay = '';
              this.formData.data.taskEndTime = '';
            }
            if (value === 'YEAR') {
              this.formData.fieldList.cycleDay = {
                ...typeCascaderField,
              };
              this.formData.fieldList.taskEndTime = {
                ...typeCascaderField,
              };
            } else {
              this.formData.fieldList.cycleDay = {
                ...typeSelectField,
                list: value === 'WEEK' ? 'weekList' : 'dateList',
              };
              if (value === 'MONTH' || value === 'WEEK') {
                this.formData.fieldList.taskEndTime = {
                  ...typeSelectField,
                  list: value === 'WEEK' ? 'weekList' : 'dateList',
                };
              } else {
                this.formData.fieldList.taskEndTime = {
                  ...typeDateField,
                };
              }
            }
            this.formData.fieldList.cycleDay = {
              ...this.formData.fieldList.cycleDay,
              label: '执行日期',
              value: 'cycleDay',
              show: !(value === 'NONE' || value === 'DAY'),
            };
            this.formData.fieldList.taskEndTime = {
              ...this.formData.fieldList.taskEndTime,
              label: '任务结束日期',
              value: 'taskEndTime',
              show: !(value === 'QUATER'),
              required: this.formData.data.collectionActionCode !== 'SMS',
            };
            this.$nextTick(() => {
              this.formData.ref.clearValidate();
            });
            break;
          case 'combineCodeChange':
            this.$set(this.formData.data, 'combineCode', value);
            break;
          case 'notGenType':
            this.$set(this.formData.data, 'notGenType', this.formData.data.notGenType === value ? '' : value);
            this.listTypeInfo.notGenTypeList.forEach((item) => {
              if (item.value !== this.formData.data.notGenType) {
                this.formData.data[item.value] = null;
              }
              this.$refs[item.value]?.[0]?.clearValidate();
            });
            break;
          default:
            break;
        }
      },
      async getCompareList(value, index) {
        if (value === 'PTRSN' || value === 'OWRS' || value === 'RERS') {
          this.formData.data.conditions[index].compareList = Object.values(this.allListTypeInfo.compareList).filter((item) => {
            return item.value === 'EQ' || item.value === 'NE';
          });
          this.formData.data.conditions[index].valueList = await useDictionary(value);
        } else {
          this.formData.data.conditions[index].compareList = Object.values(this.allListTypeInfo.compareList).filter((item) => {
            return item.value !== 'NE';
          });
        }
      },
      handleAdd() {
        this.formData.data.conditions.push(deepClone(conditionObj));
      },
      handleRemove(index) {
        this.formData.data.conditions.splice(index, 1);
      },
      notGenTypeRules(key) {
        return {
          validator: (rule, value, callback) => {
            if (this.formData.data.notGenType === key && !value) {
              return callback('请填写');
            }
            callback();
          },
        };
      },
    },
  };
</script>

<style lang="scss" scoped>
  ::v-deep .el-input__prefix {
    font-size: 14px;
    color: $--color-text-primary;
  }
  ::v-deep .dialog-form .el-date-editor--timerange.el-input__inner,
  .dialog-form__input {
    width: 450px;
    &-short {
      width: 130px;
    }
    &-shorter {
      width: 80px;
    }
  }
  ::v-deep {
    .dialog-form .el-date-editor--month,
    .dialog-form .el-input-number.is-without-controls {
      width: 130px;
    }
  }
  ::v-deep .el-form-item--small.el-form-item:nth-child(3) {
    margin-bottom: 0;
  }
  .dialog-form__select {
    width: 240px;
    @extend .mr-10;
  }
  .dialog-form__select-long {
    width: 260px;
  }
  .mr-10 {
    margin-right: 10px;
  }

  .dialog-form {
    background: #fafafa;
    padding: 18px 0;
  }
  ::v-deep.dialog-form > .el-form-item--small.el-form-item:not(:nth-last-child(1)) {
    margin-bottom: 18px;
  }
  .czmon_tip::after {
    content: attr(data-tip);
    position: absolute;
    font-size: 12px;
    color: #f55021;
    line-height: 16px;
  }
</style>
<style>
  .monthDayList-popper .el-cascader-panel .el-cascader-menu__wrap {
    max-height: 428px;
    overflow-y: auto;
  }
</style>
