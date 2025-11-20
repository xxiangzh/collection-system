<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    :projectMultiKey="'projectIdList'"
    @init="init"
    @reset="handleEvent('reset')"
    @handleEvent="handleEvent"
    ref="search"
  >
    <template v-slot:form-reduceBaseRatio>
      <div class="input-range">
        <el-input
          v-model="reduceRatioObj.reduceBaseRatioStart"
          v-inputLimit="{ limit: 2, type: '+', min: 0, max: 100 }"
          @blur="blur('min', 'reduceBaseRatio')"
        />
        <span>-</span>
        <el-input
          v-model="reduceRatioObj.reduceBaseRatioEnd"
          v-inputLimit="{ limit: 2, type: '+', min: 0, max: 100 }"
          @blur="blur('max', 'reduceBaseRatio')"
        />
      </div>
    </template>
    <template v-slot:form-reducePenalRatio>
      <div class="input-range">
        <el-input
          v-model="reduceRatioObj.reducePenalRatioStart"
          v-inputLimit="{ limit: 2, type: '+', min: 0, max: 100 }"
          @blur="blur('min', 'reducePenalRatio')"
        />
        <span>-</span>
        <el-input
          v-model="reduceRatioObj.reducePenalRatioEnd"
          v-inputLimit="{ limit: 2, type: '+', min: 0, max: 100 }"
          @blur="blur('max', 'reducePenalRatio')"
        />
      </div>
    </template>
  </search-form-prefix>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import { approveStatusList, myStatusList } from '../constant/enums.js';
  import { OR } from '@/enums/commonEnum';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          approveList: approveStatusList,
          myStatusList,
          buildingsList: [],
          orList: OR,
        },
        formData: {
          ref: null,
          data: {
            buildingIdList: [],
          },
          fieldList: [
            {
              label: '楼栋单元',
              value: 'buildingIdList',
              type: 'select',
              list: 'buildingsList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
                filterable: true,
                multiple: true,
                'collapse-tags': true,
              },
            },
            {
              label: '计费对象',
              value: 'chargeObjectName',
              type: 'input',
              el: {
                clearable: true,
                placeholder: '请输入楼栋/房号/公区',
              },
            },
            {
              label: '审批状态',
              value: 'approvalStatus',
              type: 'select',
              list: 'approveList',
              hidden: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
            {
              label: '单据状态',
              value: 'myStatus',
              type: 'select',
              list: 'myStatusList',
              hidden: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
            {
              label: '基本费减免比例(%)',
              value: 'reduceBaseRatio',
              type: 'slot',
              slotName: 'form-reduceBaseRatio',
              hidden: true,
            },
            {
              label: '违约金减免比例(%)',
              value: 'reducePenalRatio',
              type: 'slot',
              slotName: 'form-reducePenalRatio',
              hidden: true,
            },
            {
              label: '是否欠费',
              value: 'arrearsFlag',
              type: 'select',
              list: 'orList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
              hidden: true,
            },
            {
              label: '申请人',
              value: 'createBy',
              type: 'input',
              el: {
                clearable: true,
              },
              hidden: true,
            },
            {
              label: '申请时间',
              value: 'createTime',
              type: 'date',
              event: 'createTime',
              el: {
                clearable: true,
                type: 'daterange',
                valueFormat: 'yyyy-MM-dd HH:mm:ss',
                'default-time': ['00:00:00', '23:59:59'],
              },
              hidden: true,
            },
            {
              label: '审批更新时间',
              value: 'updateTime',
              type: 'date',
              event: 'updateTime',
              el: {
                clearable: true,
                type: 'daterange',
                valueFormat: 'yyyy-MM-dd HH:mm:ss',
                'default-time': ['00:00:00', '23:59:59'],
              },
              hidden: true,
            },
          ],
        },
        reduceRatioObj: {},
      };
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      handleEvent(ev, val) {
        switch (ev) {
          case 'projectId':
            this.getSelect(val);
            break;
          case 'createTime':
            const [createTimeStart, createTimeEnd] = val || [];
            this.$set(this.formData.data, 'createTimeStart', createTimeStart);
            this.$set(this.formData.data, 'createTimeEnd', createTimeEnd);
            break;
          case 'updateTime':
            const [updateTimeStart, updateTimeEnd] = val || [];
            this.$set(this.formData.data, 'updateTimeStart', updateTimeStart);
            this.$set(this.formData.data, 'updateTimeEnd', updateTimeEnd);
            break;
          case 'reset':
            this.reduceRatioObj = {};
            break;
          default:
            break;
        }
      },
      // 获取下拉框数据
      async getSelect(projectId) {
        // 重置参数
        this.formData.data = {
          ...this.formData.data,
          buildingIdList: [],
        };
        this.listTypeInfo.buildingsList = [];

        const actualProjectId = Array.isArray(projectId) ? projectId[0] : projectId;
        if (!actualProjectId || projectId[1]) return;

        const [buildingsList] = await Promise.all([
          this.getSelectData({
            apiName: 'buildingsList',
            params: { projectId: actualProjectId },
          }),
        ]);
        this.listTypeInfo = { ...this.listTypeInfo, buildingsList };
      },
      init() {
        this.getSelect(useProject().projectId);
      },
      blur(type, source) {
        const propertyMap = {
          reduceBaseRatio: ['reduceBaseRatioStart', 'reduceBaseRatioEnd'],
          reducePenalRatio: ['reducePenalRatioStart', 'reducePenalRatioEnd'],
        };
        const [startProp, endProp] = propertyMap[source];
        const { [startProp]: startValue, [endProp]: endValue } = this.reduceRatioObj;

        switch (type) {
          case 'min':
            if (startValue) {
              const max = endValue ? endValue : 100;
              if (this.Big(startValue).gt(max)) {
                this.reduceRatioObj[startProp] = max;
              }
              this.formData.data[startProp] = (this.reduceRatioObj[startProp] * 0.01).toFixed(4);
            } else {
              this.formData.data[startProp] = undefined;
            }
            break;
          case 'max':
            if (endValue) {
              const min = startValue ? startValue : 0;
              if (this.Big(endValue).lt(min)) {
                this.reduceRatioObj[endProp] = min;
              }
              this.formData.data[endProp] = (this.reduceRatioObj[endProp] * 0.01).toFixed(4);
            } else {
              this.formData.data[endProp] = undefined;
            }
            break;
          default:
            break;
        }
      },
      getFormData() {
        return this.formData.data;
      },
    },
  };
</script>
<style lang="scss" scoped>
  .input-range {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 240px;
    border-radius: 4px;
    border: 1px solid #ddd;
    &::v-deep {
      .el-input {
        display: flex;
      }
      input {
        border: none;
      }
    }
  }
</style>
