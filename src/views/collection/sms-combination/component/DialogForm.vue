<template>
  <el-dialog
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="700px"
    @close="handleClick('cancel')"
    top="50px"
  >
    <elm-form
      className="dialog-form"
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      @handleClick="handleClick"
      @handleEvent="handleEvent"
      label-width="120px"
    >
      <template v-slot:form-templateList>
        <add-minus
          :value="formData.data.templateList"
          class-name="increase-area"
          :max-length="50"
          :btnStyleObj="btnStyleObj"
          :hideBtn="isDetail || formData.data.smsType !== 'MORE'"
          @add="handleAdd"
          @remove="handleRemove"
        >
          <template v-slot="{ row, index }">
            <div class="display-flex">
              <el-form-item label="短信模版ID" :prop="`templateList.${index}.templateId`">
                <el-input
                  class="dialog-form__input"
                  :disabled="isDetail"
                  v-model="row.templateId"
                  placeholder="请输入短信模版ID"
                ></el-input>
              </el-form-item>
              <el-form-item
                label="短信模版"
                :prop="`templateList.${index}.templateContent`"
                :rules="{
                  required: true,
                  message: '请输入短信模版',
                  trigger: 'blur',
                }"
              >
                <el-input
                  :disabled="isDetail"
                  v-model="row.templateContent"
                  class="dialog-form__input"
                  type="textarea"
                  maxlength="500"
                  :show-word-limit="true"
                  rows="3"
                  placeholder="请输入短信模版"
                >
                </el-input>
              </el-form-item>
              <!-- <el-form-item
                label="短信发送时间"
                :prop="`templateList.${index}.sendTime`"
                :rules="{
                  required: true,
                  message: '请选择短信发送时间',
                  trigger: 'blur',
                }"
              >
                <el-time-picker
                  :disabled="isDetail"
                  v-model="row.sendTime"
                  value-format="HH:mm:ss"
                  class="dialog-form__input"
                  placeholder="请选择短信发送时间"
                >
                </el-time-picker>
              </el-form-item>
              <el-form-item label="短信发送周期" :prop="`templateList.${index}.sendCycle`">
                <el-input-number
                  v-model="row.sendCycle"
                  class="dialog-form__input-long"
                  :controls="false"
                  :precision="0"
                  placeholder="请输入整数值"
                  :min="1"
                  :disabled="isDetail || (!isDetail && row.cycleUnit !== 'DAY')"
                >
                </el-input-number>
                <el-select
                  :disabled="isDetail"
                  v-model="row.cycleUnit"
                  class="dialog-form__select-short"
                  filterable
                  placeholder="请选择周期"
                  @change="(val) => handleEvent('cycleChange', val, index)"
                >
                  <el-option v-for="item in listTypeInfo.cycleList" :key="item.value" :label="item.label" :value="item.value">
                  </el-option>
                </el-select>
              </el-form-item>
              <el-form-item
                v-if="row.cycleUnit !== 'NONE' && row.cycleUnit !== 'DAY'"
                label="短信发送日期"
                :prop="`templateList.${index}.cycleDay`"
                :rules="{
                  required: true,
                  message: '请选择短信发送日期',
                  trigger: 'blur',
                }"
              >
                <el-select
                  :disabled="isDetail"
                  v-model="row.cycleDay"
                  filterable
                  placeholder="请选择短信发送日期"
                  class="dialog-form__input"
                >
                  <el-option v-for="item in row.dateList" :key="item.value" :label="item.label" :value="item.value" />
                </el-select>
              </el-form-item> -->
              <el-form-item
                label="启用限制名单"
                :prop="`templateList.${index}.isRestrict`"
                :rules="{
                  required: true,
                  message: '请选择是否启用限制名单',
                  trigger: 'blur',
                }"
                style="width: 55%"
              >
                <el-radio-group v-model="row.isRestrict" :disabled="isDetail">
                  <el-radio :label="true">是</el-radio>
                  <el-radio :label="false">否</el-radio>
                </el-radio-group>
              </el-form-item>
              <el-form-item
                label="是否启用减免"
                :prop="`templateList.${index}.isReduce`"
                :rules="{
                  required: true,
                  message: '请选择是否启用减免',
                  trigger: 'blur',
                }"
              >
                <el-radio-group v-model="row.isReduce" :disabled="isDetail">
                  <el-radio :label="true">是</el-radio>
                  <el-radio :label="false">否</el-radio>
                </el-radio-group>
              </el-form-item>
              <el-form-item
                v-if="row.isReduce"
                label="减免策略"
                :prop="`templateList.${index}.collectionId`"
                :rules="{
                  required: true,
                  message: '请选择减免策略',
                  trigger: 'blur',
                }"
              >
                <el-select
                  :disabled="isDetail"
                  v-model="row.collectionId"
                  filterable
                  placeholder="请选择减免策略"
                  class="dialog-form__input"
                >
                  <el-option
                    v-for="item in listTypeInfo.reduceRule"
                    :key="item.id"
                    :label="`${item.code} (${item.name})`"
                    :value="item.id"
                  />
                </el-select>
              </el-form-item>
              <el-form-item
                label="短链有效期"
                :prop="`templateList.${index}.${row.validityType === 'days' ? 'linkValidity' : 'expireDate'}`"
                :rules="{
                  required: true,
                  message: '请选择短链有效期',
                  trigger: 'true',
                }"
              >
                <el-select
                  :disabled="isDetail"
                  v-model="row.validityType"
                  class="dialog-form__select"
                  filterable
                  placeholder="请选择有效方式"
                  @change="(val) => handleEvent('validityTypeChange', val, index)"
                >
                  <el-option
                    v-for="item in listTypeInfo.validityTypeList"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  >
                  </el-option>
                </el-select>
                <div v-if="row.validityType === 'days'" class="dialog-form__reduce ml">
                  <el-input-number
                    :disabled="isDetail"
                    v-model="row.linkValidity"
                    :controls="false"
                    :precision="0"
                    placeholder="请输入整数值"
                    :min="1"
                  >
                  </el-input-number>
                  <div class="unit">天</div>
                </div>
                <el-date-picker
                  :disabled="isDetail"
                  v-if="row.validityType === 'date'"
                  v-model="row.expireDate"
                  value-format="yyyy-MM-dd HH:mm:ss"
                  format="yyyy-MM-dd"
                  class="ml"
                  type="date"
                  placeholder="请选择日期"
                  :picker-options="{
                    disabledDate(time) {
                      return time.getTime() < Date.now() - 24 * 60 * 60 * 1000;
                    },
                  }"
                >
                </el-date-picker>
              </el-form-item>
            </div>
          </template>
        </add-minus>
      </template>
    </elm-form>
    <template v-slot:footer v-if="!isDetail">
      <el-button type="primary" @click="handleClick('save')" :loading="disableSubmit">保存</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </template>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import AddMinus from '@/components/Add-minus/index.vue';
  import { deepClone } from '@/utils/util';
  // import { NewDATE, week } from '@/enums/commonEnum';

  const templateObj = {
    templateId: '',
    templateContent: '',
    sendTime: '',
    sendCycle: undefined,
    cycleUnit: 'DAY',
    cycleDay: '',
    isRestrict: false,
    isReduce: false,
    expireDate: '',
    linkValidity: undefined,
    collectionId: '',
    // baseReduceAmount: undefined,
    // baseReduceRatio: undefined,
    // penalReduceAmount: undefined,
    // penalReduceRatio: undefined,
  };

  export default {
    name: 'DialogForm',
    components: {
      AddMinus,
    },
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    computed: {
      dialogTitle() {
        let title = '';
        switch (this.updateRow.type) {
          case 'create':
            title = '新建短信组合';
            break;
          case 'edit':
            title = '修改短信组合';
            break;
          case 'detail':
            title = '短信组合详情';
            break;
          default:
            break;
        }
        return title;
      },
      isDetail() {
        return this.updateRow.type === 'detail';
      },
    },
    data() {
      return {
        dialogVisible: true,
        // 禁止重复提交
        disableSubmit: false,
        btnStyleObj: {
          position: 'absolute',
          left: '580px',
          bottom: '20px',
        },
        listTypeInfo: {
          smsTypeList: [
            {
              label: '单模板',
              value: 'SINGLE',
            },
            {
              label: '多模板',
              value: 'MORE',
            },
          ],
          cycleList: [
            // {
            //   label: '无',
            //   value: 'NONE',
            // },
            {
              label: '天',
              value: 'DAY',
            },
            {
              label: '周',
              value: 'WEEK',
            },
            {
              label: '月',
              value: 'MONTH',
            },
          ],
          validityTypeList: [
            {
              label: '指定日期失效',
              value: 'date',
            },
            {
              label: '指定有效天数',
              value: 'days',
            },
          ],
          reduceRule: [],
        },
        formData: {
          ref: null,
          data: {
            name: '',
            templateList: [],
          },
          rules: {},
          btnList: [],
          fieldList: [
            {
              label: '短信组合名称',
              value: 'name',
              type: 'input',
              required: true,
              el: {
                style: 'width:450px',
                clearable: true,
              },
            },
            {
              label: '短信组合类型',
              value: 'smsType',
              event: 'smsType',
              type: 'select',
              list: 'smsTypeList',
              required: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                style: 'width:450px',
              },
            },
            {
              label: '',
              value: 'templateList',
              type: 'slot',
              el: {
                labelWidth: '0px',
              },
            },
          ],
        },
      };
    },
    async created() {
      this.formData.fieldList.forEach((i) => {
        i.el.disabled = this.isDetail;
      });
      if (this.updateRow.type !== 'create') {
        this.getDetail();
      } else {
        this.formData.data.templateList.push(deepClone(templateObj));
      }

      const { rules } = await this.getSelectData({
        apiName: 'reduceRule',
        format: false,
        params: {},
      });
      this.listTypeInfo.reduceRule = rules;
    },
    methods: {
      ...mapActions('saves', ['saveData']),
      ...mapActions('updates', ['updateData']),
      ...mapActions('details', ['getDetailsData']),
      ...mapActions('selects', ['getSelectData']),
      // 获取详情
      async getDetail() {
        const detailsData = await this.getDetailsData({
          params: {
            id: this.updateRow.id,
          },
        });
        const templateList = detailsData?.templateList.map((item) => {
          const obj = item;
          const keys = Object.keys(item);
          keys.forEach((key) => {
            if (obj[key] === null) obj[key] = undefined;
          });
          obj.validityType = obj.expireDate ? 'date' : 'days';
          // obj.dateList = obj.cycleUnit === 'WEEK' ? week : NewDATE;
          // // 短信发送周期为空时存的是 NONE
          // if (obj.sendCycle === 'NONE') obj.sendCycle = undefined;
          // obj.sendCycle = obj.cycleUnit === 'NOME' || obj.cycleUnit === 'DAY' ? obj.sendCycle : undefined;
          return obj;
        });
        this.formData.data = { ...detailsData, templateList };
      },
      async handleEvent(evName, value, index) {
        switch (evName) {
          case 'smsType':
            if (value === 'SINGLE') {
              this.formData.data.templateList = [this.formData.data.templateList[0]];
            }
            break;
          // case 'cycleChange':
          //   if (value !== 'DAY') {
          //     this.formData.data.templateList[index].sendCycle = undefined;
          //   }
          //   this.formData.data.templateList[index].cycleDay = '';
          //   this.formData.data.templateList[index].dateList = value === 'WEEK' ? week : NewDATE;
          //   break;
          case 'validityTypeChange':
            if (value === 'days') {
              this.formData.data.templateList[index].expireDate = '';
            } else {
              this.formData.data.templateList[index].linkValidity = undefined;
            }
            break;
          default:
            break;
        }
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                this.disableSubmit = true;
                const params = {
                  ...this.formData.data,
                  templateList: this.formData.data.templateList.map((i) => ({
                    ...i,
                    // sendCycle:
                    //   i.cycleUnit !== 'NONE' && i.cycleUnit !== 'DAY'
                    //     ? 1
                    //     : i.sendCycle == null || i.sendCycle === ''
                    //     ? 'NONE' // 为空时传 NONE
                    //     : i.sendCycle,
                  })),
                };
                try {
                  if (this.updateRow.type === 'edit') {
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
        this.formData.data.templateList.push(deepClone(templateObj));
      },
      handleRemove(index) {
        this.formData.data.templateList.splice(index, 1);
      },
    },
  };
</script>
<style lang="scss" scoped>
  .normal-dialog::v-deep {
    .el-dialog__body {
      max-height: 650px;
      overflow: auto;
    }
    .el-date-editor.el-input,
    .dialog-form__select {
      width: 220px;
      &-short {
        width: 60px;
        input {
          background: #f3f3f3;
        }
      }
    }
    .dialog-form .el-input-number.is-without-controls {
      width: 166px;
      .el-input__inner {
        border-radius: 4px 0 0 4px;
      }
    }
    .el-form-item--small.el-form-item:last-child {
      margin-bottom: 0;
    }
    .add-minus--item .el-form-item {
      margin-bottom: 18px;
    }
  }
  .display-flex {
    width: 580px;
    display: flex;
    flex-wrap: wrap;
    background: #f9f9f9;
    padding: 18px 0;
  }
  .increase-area {
    margin-left: -120px;
  }
  .dialog-form__input {
    width: 450px !important;
    &-long {
      width: 390px !important;
    }
  }
  .dialog-form__reduce {
    display: inline-block;
    .unit {
      display: inline-block;
      font-size: 14px;
      color: $--color-text-primary;
      width: 54px;
      height: 32px;
      text-align: center;
      vertical-align: middle;
      background: #f3f3f3;
      border-radius: 0 4px 4px 0;
      border: 1px solid #d8dce6;
      border-left: 0;
    }
  }
  .ml {
    margin-left: 10px;
  }
</style>
