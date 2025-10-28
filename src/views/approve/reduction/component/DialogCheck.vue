<template>
  <el-dialog
    v-loading="disableSubmit"
    element-loading-text="数据处理中..."
    :title="isBatchApprove ? '批量审批' : '审批'"
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="450px"
    @close="handleClick('cancel')"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      label-width="90px"
      @handleEvent="handleEvent"
    >
    </elm-form>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" :loading="disableSubmit">提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import Api from '../service/api';

  export default {
    name: 'DialogForm',
    props: {
      dialogData: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {
          approvalStatusList: [
            { label: '审批通过', value: 'PASS' },
            { label: '审批不通过', value: 'REJECTED' },
          ],
        },
        form: {
          approvalStatus: 'PASS',
        },
        formData: {
          ref: null,
          rules: {},
          fieldList: [
            {
              label: '审批结果',
              value: 'approvalStatus',
              type: 'radio',
              required: true,
              list: 'approvalStatusList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
            },
            {
              label: '审批意见',
              value: 'approvalIdeas',
              type: 'input',
              required: true,
              el: {
                clearable: true,
                placeholder: '请输入审批意见',
                type: 'textarea',
                maxlength: 120,
                showWordLimit: true,
                autosize: {
                  minRows: 4,
                },
                style: {
                  width: '100%',
                },
              },
            },
          ],
        },
        disableSubmit: false,
      };
    },
    computed: {
      isBatchApprove() {
        return !!this.dialogData.isBatchApprove;
      },
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      async handleEvent(evName) {
        switch (evName) {
          default:
            break;
        }
      },
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            if (this.disableSubmit) return;
            this.disableSubmit = true;
            try {
              await this.formData.ref.validate();
              const { approvalIdeas, approvalStatus } = this.form;

              await Api.baseApi(
                {
                  approvalIdeas,
                  approvalStatus,
                  idList: this.isBatchApprove
                    ? this.dialogData.data.selectedRows.map((row) => row.id)
                    : [this.dialogData.data.id],
                },
                'flowApproval'
              );
              this.$message.success('操作成功');
              this.$emit('input', false);
              this.dialogData.success?.();
              this.disableSubmit = false;
            } catch (error) {
              this.disableSubmit = false;
            }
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

<style lang="scss" scoped></style>
