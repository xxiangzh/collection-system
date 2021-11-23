<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="455px"
  >
    <div class="link-dialog">
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :btnList="formData.btnList"
        :list-type-info="listTypeInfo"
        label-width="120px"
        @handleClick="handleClick"
        @handleChange="handleChange"
      >
      </elm-form>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')">提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { OR } from '@/enums/commonEnum';
  import { RULES, FIELD_LIST } from '../constant/fields.jsx';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
      selectList: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {
          orList: OR,
          bankList: [],
        },
        form: {
          projectName: '',
          chargeObjectName: '',
          productNames: '',
          customerName: '',
          certNo: '',
          collectionOrgText: '',
          bankCode: '',
          bankAccountName: '',
          bankAccount: '',
        },
        formData: {
          ref: null,
          rules: RULES,
          btnList: [],
          fieldList: FIELD_LIST,
        },
      };
    },
    computed: {
      dialogTitle() {
        return '修改';
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
      };
      this.listTypeInfo = {
        ...this.listTypeInfo,
        ...this.selectList,
      };
    },
    methods: {
      ...mapActions('saves', {
        handleSave: 'saveData',
      }),
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      handleChange(evName, value) {
        console.log(value);
        switch (evName) {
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
                // 修改
                if (this.updateRow?.isEdit) {
                  await this.handleUpdate({
                    params: {
                      ...this.form,
                      id: this.updateRow.id,
                    },
                  });
                } else {
                  await this.handleSave({
                    params: {
                      ...this.form,
                    },
                  });
                }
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
    },
  };
</script>
