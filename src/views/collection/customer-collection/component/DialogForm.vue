<template>
  <el-dialog
    title="催收"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="785px"
    @close="handleClick('cancel')"
  >
    <elm-form
      className="dialog-form"
      label-position="top"
      :inline="true"
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      @handleClick="handleClick"
      @handleEvent="handleEvent"
      label-width
    >
      <template v-slot:form-baseReduceRatio>
        <el-input-number
          v-model="formData.data.baseReduceRatio"
          :disabled="formData.data.baseReduceType !== 'HIGHEST_RATIO'"
          :controls="false"
          :precision="2"
          placeholder="请输入减免比例"
          :min="0"
          :max="100"
          @change="(val) => handleEvent('baseReduceRatio', val)"
        >
        </el-input-number>
        <span class="percent">%</span>
      </template>
      <template v-slot:form-penalReduceRatio>
        <el-input-number
          v-model="formData.data.penalReduceRatio"
          :disabled="formData.data.penalReduceType !== 'HIGHEST_RATIO'"
          :controls="false"
          :precision="2"
          placeholder="请输入减免比例"
          :min="0"
          :max="100"
          @change="(val) => handleEvent('penalReduceRatio', val)"
        >
        </el-input-number>
        <span class="percent">%</span>
      </template>
    </elm-form>
    <template v-slot:footer>
      <el-button type="primary" @click="handleClick('generate')">生成短信</el-button>
      <el-button type="primary" @click="handleClick('send')" :loading="disableSubmit">发送短信</el-button>
    </template>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  // import { useDictionary } from '@/hooks/data/useDictsData.js';
  import api from '../constant/api';
  import { collectionReduceTypes } from '@/enums/commonEnum';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        // 禁止重复提交
        disableSubmit: false,
        listTypeInfo: {
          reduceTypeList: collectionReduceTypes,
          templateList: [],
        },
        formData: {
          ref: null,
          data: {
            templateCode: '',
          },
          rules: {
            baseReduceAmount: [
              {
                validator: (rule, value, callback) => {
                  if (value > this.formData.data.receivableTotalAmount) {
                    callback(new Error('减免金额不能大于基本费欠费'));
                  } else {
                    callback();
                  }
                },
                trigger: 'blur',
              },
            ],
            penalReduceAmount: [
              {
                validator: (rule, value, callback) => {
                  if (value > this.formData.data.penalTotalAmount) {
                    callback(new Error('减免金额不能大于违约金额'));
                  } else {
                    callback();
                  }
                },
                trigger: 'blur',
              },
            ],
            baseReduceRatio: [
              {
                validator: (rule, value, callback) => {
                  if (
                    this.formData.data.baseReduceType === 'HIGHEST_RATIO' &&
                    this.originReduceData?.baseReduceType === 'HIGHEST_RATIO' &&
                    value > this.originReduceData?.baseReduceRatio
                  ) {
                    callback(new Error(`允许录入最高减免比例为${this.originReduceData?.baseReduceRatio}%`));
                  } else {
                    callback();
                  }
                },
                trigger: 'blur',
              },
            ],
            penalReduceRatio: [
              {
                validator: (rule, value, callback) => {
                  if (
                    this.formData.data.penalReduceType === 'HIGHEST_RATIO' &&
                    this.originReduceData?.penalReduceType === 'HIGHEST_RATIO' &&
                    value > this.originReduceData?.penalReduceRatio
                  ) {
                    callback(new Error(`允许录入最高减免比例为${this.originReduceData?.penalReduceRatio}%`));
                  } else {
                    callback();
                  }
                },
                trigger: 'blur',
              },
            ],
            mobile: [
              {
                validator: (rule, value, callback) => {
                  const reg = /^1[3-9]\d{9}$/;
                  const arr = value.split(',');
                  const result = arr.every((item) => {
                    return reg.test(item);
                  });
                  if (!result) {
                    callback(new Error('请输入正确的手机号(多个号码以,隔开)'));
                  } else {
                    callback();
                  }
                },
                trigger: 'blur',
              },
            ],
          },
          fieldList: {
            chargeObjectName: {
              label: '计费对象',
              value: 'chargeObjectName',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            customerName: {
              label: '客户名称',
              value: 'customerName',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            customerMobile: {
              label: '客户手机号',
              value: 'customerMobile',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            receivableTotalAmount: {
              label: '基本费欠费金额',
              value: 'receivableTotalAmount',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            penalTotalAmount: {
              label: '违约金额',
              value: 'penalTotalAmount',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            debtTotalAmount: {
              label: '总欠费金额',
              value: 'debtTotalAmount',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            baseReduceType: {
              label: '基本费减免方式',
              value: 'baseReduceType',
              type: 'select',
              list: 'reduceTypeList',
              event: 'baseReduceType',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
            baseReduceAmount: {
              label: '减免金额',
              value: 'baseReduceAmount',
              type: 'inputNumber',
              event: 'baseReduceAmount',
              el: {
                clearable: true,
                controls: false,
                min: 0,
                precision: 2,
                disabled: false,
                placeholder: '请输入减免金额',
              },
            },
            baseReduceRatio: {
              label: '减免比例',
              value: 'baseReduceRatio',
              type: 'slot',
            },
            penalReduceType: {
              label: '违约金减免方式',
              value: 'penalReduceType',
              type: 'select',
              list: 'reduceTypeList',
              event: 'penalReduceType',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
            penalReduceAmount: {
              label: '减免金额',
              value: 'penalReduceAmount',
              type: 'inputNumber',
              event: 'penalReduceAmount',
              el: {
                clearable: true,
                controls: false,
                min: 0,
                precision: 2,
                disabled: false,
                placeholder: '请输入减免金额',
              },
            },
            penalReduceRatio: {
              label: '减免比例',
              value: 'penalReduceRatio',
              type: 'slot',
            },
            templateCode: {
              label: '消息模板',
              value: 'templateCode',
              type: 'select',
              list: 'templateList',
              event: 'templateCode',
              required: true,
              defaultProps: {
                label: 'templateId',
                value: 'templateCode',
              },
              el: {
                clearable: true,
              },
            },
            mobile: {
              label: '接收手机号',
              value: 'mobile',
              type: 'input',
              className: 'last-item',
              required: true,
              el: {
                clearable: true,
              },
            },
            collectionRecord: {
              label: '催收详情与备注',
              value: 'collectionRecord',
              type: 'input',
              el: {
                type: 'textarea',
                disabled: true,
                rows: 4,
              },
            },
            content: {
              label: '短信内容',
              value: 'content',
              type: 'input',
              el: {
                type: 'textarea',
                disabled: true,
                rows: 4,
              },
            },
          },
        },
        originReduceData: {}, // 减免策略数据
      };
    },
    async created() {
      // this.listTypeInfo.reduceTypeList = await useDictionary('IDCDTN');
      this.listTypeInfo.templateList = await this.getSelectData({
        apiName: 'messageList',
        format: false,
      });
      if (this.updateRow?.isEdit) {
        this.formData.data = { ...this.updateRow, mobile: this.updateRow.customerMobile };
        this.getReduce();
        this.getCollectRecord();
      }
    },
    methods: {
      ...mapActions('saves', ['saveData']),
      ...mapActions('selects', ['getSelectData']),
      // 获取减免策略
      async getReduce() {
        const { data } = await api.baseApi({ projectId: this.updateRow.projectId }, 'getReduce');
        this.handleReduceResult(data);
      },
      // 通过策略id获取减免策略
      async getReduceById(reduceRuleId) {
        const { data } = await api.baseApi({ id: reduceRuleId }, 'getreducebyid');
        this.handleReduceResult(data);
      },
      handleReduceResult(data) {
        this.originReduceData = { ...data };
        this.formData.data = { ...this.formData.data, ...data };
        Object.keys(data).forEach((item) => {
          if (data[item] && item !== 'templateCode') {
            this.handleEvent(item, data[item]);
          }
        });
      },
      // 获取催收详情
      async getCollectRecord() {
        const { projectId, customerId, customerType, chargeObjectId, chargeObjectType } = this.updateRow;
        const {
          data: { records },
        } = await api.baseApi(
          {
            pageNo: 1,
            pageSize: 100,
            executeStatus: 'PROCESSED',
            projectId,
            customerId,
            customerType,
            chargeObjectId,
            chargeObjectType,
          },
          'record'
        );
        let recordStr = '';
        (records || []).forEach((item) => {
          recordStr += `${item.executeTime + item.realExecuteEmployeeName}执行了${item.collectionActionName}催收,结果${
            item.resultText || '无'
          };`;
        });
        this.$set(this.formData.data, 'collectionRecord', recordStr || '无');
      },
      async handleEvent(evName, value) {
        const { receivableTotalAmount, penalTotalAmount } = this.formData.data;
        switch (evName) {
          case 'baseReduceType':
            value === 'RATIO' || value === 'HIGHEST_RATIO'
              ? (this.formData.fieldList.baseReduceAmount.el.disabled = true)
              : (this.formData.fieldList.baseReduceAmount.el.disabled = false);
            if (value === 'RATIO') {
              const baseReduceRatio =
                this.originReduceData?.baseReduceType === 'RATIO' ? this.originReduceData?.baseReduceRatio : 0;
              this.formData.data.baseReduceRatio = baseReduceRatio;
              this.handleEvent('baseReduceRatio', baseReduceRatio);
            }
            break;
          case 'penalReduceType':
            value === 'RATIO' || value === 'HIGHEST_RATIO'
              ? (this.formData.fieldList.penalReduceAmount.el.disabled = true)
              : (this.formData.fieldList.penalReduceAmount.el.disabled = false);
            if (value === 'RATIO') {
              const penalReduceRatio =
                this.originReduceData?.penalReduceType === 'RATIO' ? this.originReduceData?.penalReduceRatio : 0;
              this.formData.data.penalReduceRatio = penalReduceRatio;
              this.handleEvent('penalReduceRatio', penalReduceRatio);
            }
            break;
          case 'baseReduceAmount':
            const { baseReduceAmount } = this.formData.data;
            this.formData.data.baseReduceRatio =
              receivableTotalAmount && baseReduceAmount ? (baseReduceAmount / receivableTotalAmount) * 100 : 0;
            break;
          case 'penalReduceAmount':
            const { penalReduceAmount } = this.formData.data;
            this.formData.data.penalReduceRatio =
              penalTotalAmount && penalReduceAmount ? (penalReduceAmount / penalTotalAmount) * 100 : 0;
            break;
          case 'baseReduceRatio':
            this.formData.data.baseReduceAmount = receivableTotalAmount && value ? receivableTotalAmount * value * 0.01 : 0;
            break;
          case 'penalReduceRatio':
            this.formData.data.penalReduceAmount = penalTotalAmount && value ? penalTotalAmount * value * 0.01 : 0;
            break;
          case 'templateCode':
            const reduceRuleId = this.listTypeInfo.templateList.find(({ templateCode }) => templateCode === value)?.reduceRuleId;
            if (reduceRuleId != null) {
              this.getReduceById(reduceRuleId);
            }
            break;
          default:
            break;
        }
      },
      // 处理表单点击事件
      handleClick(evName) {
        const {
          projectId,
          projectName,
          chargeObjectId,
          chargeObjectName,
          chargeObjectType,
          customerId,
          customerName,
          customerType,
          customerMobile,
          mobile,
          penalReduceAmount,
          penalTotalAmount,
          baseReduceAmount,
          receivableTotalAmount,
          templateCode,
        } = this.formData.data;
        const params = {
          projectId,
          projectName,
          chargeObjectId,
          chargeObjectName,
          chargeObjectType,
          customerId,
          customerName,
          customerType,
          customerMobile,
          mobile,
          penalReduceAmount,
          penalTotalAmount,
          receivableReduceAmount: baseReduceAmount,
          receivableTotalAmount,
          templateCode,
        };
        switch (evName) {
          case 'generate':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                const { data } = await api.baseApi(params, 'generate');
                this.$set(this.formData.data, 'content', data);
              }
            });
            break;
          case 'send':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                this.disableSubmit = true;
                try {
                  await this.saveData({
                    params: {
                      ...params,
                      reduceRuleId: this.listTypeInfo.templateList.find((i) => i.templateCode === params.templateCode)
                        ?.reduceRuleId,
                    },
                    text: '发送成功',
                  });
                  this.$emit('input', false);
                } catch (error) {
                  this.disableSubmit = false;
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
<style lang="scss" scoped>
  ::v-deep .elm-form .el-form-item__content {
    .el-input,
    .el-input-number,
    .el-textarea,
    .el-select {
      width: 220px;
    }
  }
  ::v-deep .el-form--inline .el-form-item {
    margin-right: 15px;
  }
  ::v-deep .last-item {
    margin-right: 20px !important;
  }
  .percent {
    position: absolute;
    right: 10px;
    font-size: 14px;
    color: #1b355a;
  }
</style>
