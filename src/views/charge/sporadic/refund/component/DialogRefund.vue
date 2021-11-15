<template>
  <el-dialog
    :title="title"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="420px"
  >
    <div>
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        label-width="135px"
        @handleClick="handleClick"
      />
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')">{{ title }}</el-button>
      <el-button @click="handleClick('cancel')">{{ cancelText }}</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import { FIELD_LIST_REFUND } from '../constant/dialogFields.jsx';

  export default {
    name: 'DialogNew',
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
        form: {
          projectId: '',
          projectName: '',
        },
        formData: {
          ref: null,
          rules: {},
          data: {},
          fieldList: FIELD_LIST_REFUND,
        },
      };
    },
    computed: {
      title() {
        return this.updateRow.type === 'red' ? '红冲退款' : '确认退款';
      },
      cancelText() {
        return this.updateRow.type === 'red' ? '取消' : '驳回退款';
      },
    },
    created() {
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

<style>
  /* .link-dialog {
    padding: 0px 30px 10px 30px;
  } */
  /* .table-row-add {
    width: 100%;
    padding: 8px 0;
    background: rgba(45, 115, 218, 0.1);
    color: #2d73da;
    text-align: center;
    margin-top: 10px;
    cursor: pointer;
  } */
</style>
