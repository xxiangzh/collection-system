<template>
  <el-dialog
    :title="dialogTitle"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="420px"
  >
    <div>
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="formData.data"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        label-width="135px"
        @handleClick="handleClick"
      />
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')">提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import { FIELD_LIST_REFUND } from '../constant/dialogFields.jsx';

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
        dialogVisible: true,
        listTypeInfo: {
          // chargeObjectList: [],
        },
        // form: {
        //   projectId: '',
        //   projectName: '',
        // },
        formData: {
          ref: null,
          rules: {},
          data: {},
          fieldList: FIELD_LIST_REFUND,
        },
        addFieldList: [
          {
            label: `可${this.updateRow.dialogTitle.charAt(0)}金额`,
            value: 'receivableDate',
            type: 'input',
            required: true,
            el: { disabled: true },
          },
          {
            label: `${this.updateRow.dialogTitle}金额`,
            value: 'receivableDate',
            type: 'input',
            required: true,
          },
          {
            label: '备注',
            value: 'receivableDate',
            type: 'input',
            el: {
              type: 'textarea',
            },
          },
        ],
      };
    },
    computed: {
      dialogTitle() {
        return this.updateRow.dialogTitle;
      },
    },
    created() {
      this.formData.fieldList = [...FIELD_LIST_REFUND, ...this.addFieldList];
      this.getSelectList();
    },
    methods: {
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      async getSelectList() {
        const { projectId, projectName } = await useProject();
        this.form = {
          ...this.form,
          projectId,
          projectName,
        };
      },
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
