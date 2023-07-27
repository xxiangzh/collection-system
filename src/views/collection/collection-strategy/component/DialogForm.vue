<template>
  <el-dialog
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="900px"
    @close="handleClick('cancel')"
  >
    <elm-form
      className="dialog-form"
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      @handleClick="handleClick"
      label-width="110px"
      :disabled="updateRow && updateRow.isDetail"
    >
      <template v-slot:form-isAppVisible>
        <el-radio-group v-model="formData.data.isAppVisible">
          <el-radio :label="true">是</el-radio>
          <el-radio :label="false">否</el-radio>
        </el-radio-group>
      </template>
      <template v-slot:form-conditions>
        <add-minus
          :value="formData.data.conditions"
          @add="handleAdd"
          @remove="handleRemove"
          :disabled="updateRow && updateRow.isDetail"
        >
          <template v-slot="{ row, index }">
            <div style="white-space: nowrap">
              <el-select
                class="dialog-form__input-shorter mr-10"
                v-if="index !== 0"
                v-model="row.conditionConnectOperator"
                filterable
                placeholder="请选择"
              >
                <el-option v-for="item in listTypeInfo.connectList" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
              </el-select>
              <el-select
                class="dialog-form__select"
                v-model="row.condition"
                filterable
                placeholder="请选择催收条件"
                @change="(val) => handleEvent('conditionChange', val, index)"
              >
                <el-option v-for="item in listTypeInfo.conditionList" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
              </el-select>
              <el-select class="dialog-form__input-short" v-model="row.operator" filterable placeholder="请选择关系">
                <el-option v-for="item in row.compareList" :key="item.value" :label="item.label" :value="item.value"> </el-option>
              </el-select>
              <el-input-number
                v-if="row.condition === 'CGAMT' || row.condition === 'PTAMT' || row.condition === 'CGMON'"
                v-model="row.conditionValue"
                placeholder="请输入条件值"
                :controls="false"
                :precision="2"
                :min="0"
              ></el-input-number>
              <el-input-number
                v-if="
                  row.operator === 'BETWEEN' &&
                  (row.condition === 'CGAMT' || row.condition === 'PTAMT' || row.condition === 'CGMON')
                "
                v-model="row.conditionValue2"
                placeholder="请输入条件值"
                :controls="false"
                :precision="2"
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
          <el-option v-for="item in listTypeInfo.collectionActionList" :key="item.id" :label="item.name" :value="item.id">
          </el-option>
        </el-select>
        <el-form-item
          v-if="formData.data.collectionActionId === 1"
          prop="templateCode"
          :rules="{
            required: true,
            message: '请选择短信模板',
            trigger: 'change',
          }"
          style="display: inline-block; margin-bottom: 0"
        >
          <el-select class="dialog-form__select" v-model="formData.data.templateCode" filterable placeholder="请选择短信模板">
            <el-option v-for="item in listTypeInfo.templateList" :key="item.code" :label="item.name" :value="item.code">
            </el-option>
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
          <el-option v-for="item in listTypeInfo.cycleList" :key="item.value" :label="item.label" :value="item.value">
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
    </elm-form>
    <template v-slot:footer v-if="!updateRow || !updateRow.isDetail">
      <el-button type="primary" @click="handleClick('save')" :loading="disableSubmit">保存</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </template>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import addMinus from '@/components/Add-minus/index.vue';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { deepClone } from '@/utils/util';
  import { NewDATE, week, OR } from '@/enums/commonEnum';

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
    name: 'DialogForm',
    components: {
      addMinus,
    },
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    computed: {
      dialogTitle() {
        return this.updateRow?.isEdit ? '修改催收策略' : this.updateRow?.isDetail ? '催收策略详情' : `新建催收策略`;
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
        dialogVisible: true,
        // 禁止重复提交
        disableSubmit: false,
        listTypeInfo: {
          conditonList: [],
          connectList: [
            {
              label: '且',
              value: 'AND',
            },
            {
              label: '或',
              value: 'OR',
            },
          ],
          compareList: [],
          collectionActionList: [],
          templateList: [],
          cycleList: [],
          dateList: [],
          orList: OR,
        },
        formData: {
          ref: null,
          data: {
            isAppVisible: true,
            isSyncIoc: true,
            name: '',
            collectionActionId: '',
            conditions: [],
            cyclePer: '',
            cycleUnit: 'NONE',
            endTime: '',
            startTime: '',
            templateCode: '',
            cycleDay: '',
            time: null,
          },
          rules: {
            conditions: [{ required: true, validator, trigger: 'change' }],
            collectionActionId: [{ required: true, message: '请选择催收行为', trigger: 'change' }],
          },
          fieldList: {
            name: {
              label: '策略名称',
              value: 'name',
              type: 'input',
              required: true,
            },
            isAppVisible: {
              label: '同步APP',
              value: 'isAppVisible',
              type: 'radio',
              list: 'orList',
              required: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              className: 'form-inline',
              el: {
                style: 'width: 240px',
              },
            },
            isSyncIoc: {
              label: '是否同步工单',
              value: 'isSyncIoc',
              type: 'radio',
              list: 'orList',
              required: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              className: 'form-inline',
              el: {
                style: 'width: 240px',
              },
            },
            conditions: {
              label: '催收条件',
              value: 'conditions',
              type: 'slot',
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
            time: {
              label: '生效期限',
              value: 'time',
              type: 'slot',
              required: true,
            },
          },
        },
      };
    },
    async created() {
      await this.init();
      if (this.updateRow) {
        this.getDetail();
      } else {
        this.formData.data.conditions.push(deepClone(conditionObj));
      }
    },
    methods: {
      ...mapActions('saves', ['saveData']),
      ...mapActions('updates', ['updateData']),
      ...mapActions('details', ['getDetailsData']),
      ...mapActions('selects', ['getSelectData']),
      async init() {
        this.listTypeInfo.conditionList = await useDictionary('CLTCD');
        this.listTypeInfo.compareList = await useDictionary('CDOPT');
        // this.listTypeInfo.connectList = await useDictionary('CNOPT');
        // this.listTypeInfo.collectionActionList = await useDictionary('CLTBEH');
        this.listTypeInfo.cycleList = await useDictionary('BHCCPD');
        this.listTypeInfo.collectionActionList = await this.getSelectData({
          apiName: 'collectionActionList',
          format: false,
        });
        this.listTypeInfo.dateList = this.formData.data.cycleDay === 'WEEK' ? week : NewDATE;
      },
      // 获取详情
      async getDetail() {
        const data = await this.getDetailsData({
          params: {
            id: this.updateRow?.id,
          },
        });
        const arr = data.conditions.map((item) => {
          const obj = deepClone(item);
          obj.compareList = [];
          obj.valueList = [];
          obj.conditionValue =
            obj.condition === 'PTRSN' || obj.condition === 'OWRS' || obj.condition === 'RERS'
              ? obj.conditionValue.split(',')
              : obj.conditionValue;
          return obj;
        });
        data.conditions = arr;
        this.formData.data = {
          ...this.formData.data,
          ...data,
          time: data.startTime ? [data.startTime, data.endTime] : null,
        };
        data.conditions.forEach((item, index) => {
          this.getCompareList(item.condition, index);
        });
        this.handleEvent('collectionActionChange', data.collectionActionId);
        this.handleEvent('cycleChange', data.cycleUnit);
      },
      async handleEvent(evName, value, index) {
        switch (evName) {
          case 'conditionChange':
            this.formData.data.conditions[index].operator = '';
            this.formData.data.conditions[index].conditionValue = undefined;
            this.getCompareList(value, index);
            break;
          case 'collectionActionChange':
            if (value === 1) {
              this.listTypeInfo.templateList = await this.getSelectData({
                apiName: 'templateList',
                params: {
                  // smsType: this.formData.data.cycleUnit === 'NONE' ? 'SINGLE' : 'MORE',
                },
                format: false,
              });
            } else {
              this.formData.data.templateCode = '';
            }
            this.formData.ref.clearValidate();
            break;
          case 'cycleChange':
            if (value === 'DAY') {
              this.formData.fieldList.cyclePer.required = true;
            } else {
              this.formData.fieldList.cyclePer.required = false;
              this.formData.data.cyclePer = '';
            }
            this.formData.fieldList.cycleDay.show = !(value === 'NONE' || value === 'DAY');
            this.formData.data.cycleDay = this.updateRow ? this.formData.data.cycleDay : '';
            this.listTypeInfo.dateList = value === 'WEEK' ? week : NewDATE;
            this.$nextTick(() => {
              this.formData.ref.clearValidate();
            });
            // if (this.formData.data.collectionActionId === 1) {
            // this.listTypeInfo.templateList = await this.getSelectData({
            //   apiName: 'templateList',
            //   params: {
            //     // smsType: value === 'NONE' ? 'SINGLE' : 'MORE'
            //   },
            //   format: false,
            // });
            // if (
            //   !this.updateRow?.isDetail &&
            //   !this.listTypeInfo.templateList.find(({ code }) => code === this.formData.data.templateCode)
            // ) {
            //   this.formData.data.templateCode = '';
            // }
            // }
            break;
          default:
            break;
        }
      },
      async getCompareList(value, index) {
        if (value === 'PTRSN' || value === 'OWRS' || value === 'RERS') {
          this.formData.data.conditions[index].compareList = Object.values(this.listTypeInfo.compareList).filter((item) => {
            return item.value === 'EQ' || item.value === 'NE';
          });
          this.formData.data.conditions[index].valueList = await useDictionary(value);
        } else {
          this.formData.data.conditions[index].compareList = Object.values(this.listTypeInfo.compareList).filter((item) => {
            return item.value !== 'NE';
          });
        }
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                this.disableSubmit = true;
                const { conditions, time, cyclePer, cycleUnit, ...rest } = this.formData.data;
                const arr = conditions.map((item) => {
                  const { compareList, valueList, conditionValue, ...rst } = item;
                  return {
                    conditionValue: Array.isArray(conditionValue) ? conditionValue.join(',') : conditionValue,
                    ...rst,
                  };
                });
                const params = {
                  ...rest,
                  startTime: time[0],
                  endTime: time[1],
                  conditions: arr,
                  cyclePer: cycleUnit !== 'NONE' && cycleUnit !== 'DAY' ? 1 : cyclePer,
                  cycleUnit,
                };
                try {
                  // 修改
                  if (this.updateRow?.isEdit) {
                    await this.updateData({
                      params,
                    });
                  } else {
                    await this.saveData({
                      params,
                    });
                  }
                  this.$emit('input', false);
                } catch (error) {
                  this.disableSubmit = false;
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
      handleAdd() {
        this.formData.data.conditions.push(deepClone(conditionObj));
      },
      handleRemove(index) {
        this.formData.data.conditions.splice(index, 1);
      },
    },
  };
</script>

<style lang="scss" scoped>
  ::v-deep .el-dialog {
    width: fit-content !important;
  }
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
  ::v-deep .form-inline {
    display: inline-block;
  }
</style>
