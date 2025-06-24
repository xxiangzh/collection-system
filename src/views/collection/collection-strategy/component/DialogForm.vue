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
      <template v-slot:form-acts>
        <ActGroup
          v-if="isInit"
          ref="actGroupRef"
          :data="formData.data.acts"
          :disabled="updateRow && updateRow.isDetail"
          :isConditionV1="isConditionV1"
        ></ActGroup>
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
  import { deepClone } from '@/utils/util';
  import { OR, collectionStrategyTypes } from '@/enums/commonEnum';
  import ActGroup from './ActGroup/index.vue';
  import { customerTagList } from '../constant/enums';

  export default {
    name: 'DialogForm',
    components: { ActGroup },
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
      isConditionV1() {
        return this.formData.data.conditionVersion === 1;
      },
    },
    watch: {
      isConditionV1: {
        handler(val) {
          this.formData.fieldList.isAppVisible.show = !!val;
          this.formData.fieldList.customerTags.show = !!val;
        },
        immediate: true,
      },
    },
    data() {
      return {
        dialogVisible: true,
        // 禁止重复提交
        disableSubmit: false,
        listTypeInfo: {
          orList: OR,
          collectionStrategyTypes,
          customerTagList,
        },
        formData: {
          ref: null,
          data: {
            isAppVisible: false,
            isSyncIoc: true,
            name: '',
            type: null,
            acts: [], // 催收行为组
            customerTags: [],
            conditionVersion: 2,
          },
          rules: {},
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
              show: false,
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
            type: {
              label: '策略类型',
              value: 'type',
              type: 'select',
              list: 'collectionStrategyTypes',
              required: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                filterable: true,
              },
            },
            customerTags: {
              label: '禁用客户标签',
              value: 'customerTags',
              type: 'select',
              list: 'customerTagList',
              required: false,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                multiple: true,
                filterable: true,
                placeholder: '选择的客户标签所对应客户将不触发',
                style: 'width: 260px',
                clearable: true,
              },
              show: false,
            },
            acts: {
              label: '', // 催收行为组
              value: 'acts',
              type: 'slot',
              labelWidth: '0px',
            },
          },
        },
        isInit: false,
      };
    },
    async created() {
      if (this.updateRow) {
        await this.getDetail();
      }
      this.$nextTick(() => {
        this.isInit = true;
      });
    },
    methods: {
      ...mapActions('saves', ['saveData']),
      ...mapActions('updates', ['updateData']),
      ...mapActions('details', ['getDetailsData']),
      // 获取详情
      async getDetail() {
        const data = await this.getDetailsData({
          params: {
            id: this.updateRow?.id,
          },
        });
        const { acts } = data;
        const arr = acts.map((act) => ({
          ...act,
          time: act.startTime ? [act.startTime, act.endTime] : null,
          conditions:
            act.conditions?.map((item) => {
              const obj = deepClone(item);
              obj.compareList = [];
              obj.valueList = [];
              obj.conditionValue =
                obj.condition === 'PTRSN' || obj.condition === 'OWRS' || obj.condition === 'RERS'
                  ? obj.conditionValue.split(',')
                  : obj.conditionValue;
              return obj;
            }) ?? [],
        }));
        data.acts = arr;
        this.formData.data = {
          ...this.formData.data,
          ...data,
        };
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            Promise.all([this.formData.ref.validate(), this.$refs.actGroupRef.validate()]).then(async () => {
              this.disableSubmit = true;
              const { acts } = this.formData.data;
              const arr = acts.map(({ conditions, time, cyclePer, cycleUnit, ...rest }) => {
                return {
                  ...rest,
                  startTime: time[0],
                  endTime: time[1],
                  conditions: conditions.map((item) => {
                    const { compareList, valueList, conditionValue, ...rst } = item;
                    return {
                      conditionValue: Array.isArray(conditionValue) ? conditionValue.join(',') : conditionValue,
                      ...rst,
                    };
                  }),
                  cyclePer: cycleUnit !== 'NONE' && cycleUnit !== 'DAY' ? 1 : cyclePer,
                  cycleUnit,
                };
              });
              const params = {
                ...this.formData.data,
                acts: arr,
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
            });
            break;
          case 'cancel':
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  .normal-dialog::v-deep .el-dialog {
    width: fit-content !important;
    min-width: 835px;
  }
  .normal-dialog::v-deep .form-inline {
    display: inline-block;
  }
</style>
