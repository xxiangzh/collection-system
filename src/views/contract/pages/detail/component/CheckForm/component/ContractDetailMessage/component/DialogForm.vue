<template>
  <el-dialog
    @close="handleClick('cancel')"
    title="添加收费项"
    lock-scroll
    class="normal-dialog"
    width="450px"
    :visible.sync="dialogVisible"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="fieldList"
      :list-type-info="formData.listTypeInfo"
      :rules="formData.rules"
      label-width="100px"
      @handleEvent="handleEvent"
    >
      <template v-slot:form-penaltyRatio>
        <div class="percent-input">
          <el-input-number
            v-model="formData.data.penaltyRatio"
            placeholder="请输入违约金比例"
            :controls="false"
            :clearable="true"
            :style="{ width: '240px' }"
            :precision="2"
            :min="0"
            :max="100"
          />
          <div class="percent-input-num">%</div>
        </div>
      </template>
    </elm-form>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')">保存</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import Api from '../../../service/api';
  import { useProject } from '@/hooks/event/useProject';

  export default {
    props: {
      form: {
        default: {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        formData: {
          ref: null,
          rules: {
            price: [
              {
                validator: (rule, value, callback) => {
                  if (value < 0) {
                    return callback(new Error('计费单价不能为负数'));
                  }
                  callback();
                },
                trigger: 'blur',
              },
            ],
          },
          data: {
            isInvoice: false,
            isCollection: false,
            isEnabled: true,
            feeRuleId: 0,
            price: undefined,
          },
          listTypeInfo: {
            categoryList: {},
          },
        },
        fieldList: [
          {
            label: '物业项目',
            value: 'projectName',
            type: 'input',
            required: true,
            el: {
              disabled: true,
            },
          },
          {
            label: '收费类别',
            value: 'categoryId',
            type: 'select',
            list: 'categoryList',
            defaultProps: {
              label: 'label',
              value: 'value',
            },
            required: true,
          },
          {
            label: '收费项',
            value: 'name',
            type: 'input',
            required: true,
            el: {
              clearable: true,
            },
          },
          {
            label: '收费项编码',
            value: 'code',
            type: 'input',
            required: true,
            el: {
              clearable: true,
            },
          },
          {
            label: '违约金比例',
            value: 'penaltyRatio',
            type: 'slot',
            required: true,
          },
          {
            label: '计费单价',
            value: 'price',
            type: 'inputNumber',
            event: 'price',
            required: true,
            el: {
              clearable: true,
              controls: false,
              placeholder: '请输入计费单价',
            },
          },
        ],
      };
    },
    async created() {
      const { projectId, projectName } = this.form;
      this.$set(this.formData, 'data', {
        ...this.formData.data,
        projectId,
        projectName: projectName || useProject().projectName,
      });
      this.formData.listTypeInfo.categoryList = await this.getSelectData({
        apiName: 'feeCategoriesList',
        params: { orderBuzCode: '02' },
      });
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                await Api.baseApi(
                  {
                    ...this.formData.data,
                    feeRuleId: 3,
                    penaltyRatio: this.Big(this.formData.data.penaltyRatio).div(100).toNumber(),
                  },
                  'addChild'
                );
                this.$message.success('添加成功');
                this.$emit('action');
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
      /**
       * @handleEvent 处理表单change事件
       */
      handleEvent(ev) {
        switch (ev) {
          case 'price':
            const curValueArr = `${this.formData.data[ev]}`.split('.');
            if (curValueArr[1]?.length > 10) {
              this.$nextTick(() => {
                this.formData.data[ev] = Number(`${curValueArr[0]}.${curValueArr[1].substring(0, 10)}`);
              });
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
  ::v-deep .el-dialog__body {
    padding: 25px 40px !important;
  }
  .percent-input {
    display: flex;
    justify-self: start;
    &-num {
      padding: 0 10px;
      margin-left: -40px;
      z-index: 100;
    }
  }
</style>
