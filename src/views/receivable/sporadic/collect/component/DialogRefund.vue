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
      <el-button type="primary" @click="handleClick('save')">提交</el-button>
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
      return {
        dialogRefundShow: true,
        listTypeInfo: {},

        formData: {
          ref: null,
          rules: {},
          data: {
            projectId: '',
          },
          fieldList: [
            {
              label: '实收金额',
              value: 'projectId',
              type: 'input',
              required: true,
              el: {
                disabled: true,
              },
            },
            {
              label: '退款金额',
              value: 'projectId1',
              type: 'input',
              required: true,
            },
            {
              label: '备注',
              value: 'projectId2',
              type: 'input',
              required: false,
              el: {
                type: 'textarea',
                rows: 4,
                clearable: true,
                maxlength: 250,
                showWordLimit: true,
              },
            },
          ],
        },
      };
    },
    computed: {},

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
                    deductionAmount: this.form.deductionAmount,
                    ids: [this.form.id],
                  },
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
