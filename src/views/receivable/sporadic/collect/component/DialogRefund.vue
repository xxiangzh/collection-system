<template>
  <el-dialog
    title="退款"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogRefundShow"
    width="420px"
  >
    <div>
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="formData.data"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        label-width="100px"
        @handleClick="handleClick"
      />
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick>提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';

  export default {
    name: 'DialogRefund',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      const refundAmountRules = (rule, value, callback) => {
        if (value === undefined) {
          callback(new Error('请输入退款金额'));
        } else if (value === '') {
          callback(new Error('请输入退款金额'));
        } else if (value < 0) {
          callback(new Error('退款金额不能小于0'));
        } else if (value > this.updateRow.amount) {
          callback(new Error('退款金额不能大于实收金额'));
        } else {
          callback();
        }
      };
      return {
        dialogRefundShow: true,
        listTypeInfo: {},

        formData: {
          ref: null,
          rules: {
            refundAmount: [{ validator: refundAmountRules, trigger: 'blur' }],
          },
          data: {
            chargeSerialNo: '', // 收款流水号
            projectId: '', // 项目id
            refundAmount: undefined, // 退款金额
            remark: '', // 备注
          },
          fieldList: [
            {
              label: '实收金额',
              value: 'amount',
              type: 'input',
              required: true,
              el: {
                disabled: true,
              },
            },
            {
              label: '退款金额',
              value: 'refundAmount',
              type: 'inputNumber',
              required: true,
              el: {
                clearable: true,
                precision: 2,
                controls: false,
                placeholder: '请输入退款金额',
              },
            },
            {
              label: '备注',
              value: 'remark',
              type: 'input',
              required: false,
              el: {
                type: 'textarea',
                rows: 4,
                clearable: true,
                maxlength: 250,
                // showWordLimit: true,
              },
            },
          ],
        },
      };
    },
    mounted() {
      this.formData.data = {
        ...this.formData.data,
        amount: this.updateRow.amount,
        projectId: this.updateRow.projectId,
        chargeSerialNo: this.updateRow.no,
        remark: this.updateRow.remark,
      };
    },

    methods: {
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'cancel':
            this.formData.ref.resetFields();
            this.$emit('input', false);
            break;
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                await this.handleUpdate({
                  params: {
                    ...this.formData.data,
                  },
                  // typeName: 'receivable-sporadic-collect-refund',
                  text: '退款成功',
                });
                this.$emit('input', false);
              }
            });
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style></style>
