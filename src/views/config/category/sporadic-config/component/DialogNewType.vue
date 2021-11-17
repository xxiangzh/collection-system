<template>
  <el-dialog
    title="新建收费类别"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="420px"
    @close="handleClick('cancel')"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      label-width="120px"
    >
      <!-- class="form-col-2" -->
    </elm-form>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')">提 交</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import { RULES, FIELD_NEW_TYPE } from '../constant/dialogFields.js';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    computed: {},
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {
          // feesRulesList: [],
          // unitList: [],
        },
        formData: {
          ref: 'form',
          rules: RULES,
          data: {
            code: '',
            description: '',
            name: '',
            id: null,
          },
          fieldList: FIELD_NEW_TYPE,
        },
      };
    },
    mounted() {
      this.formData.data = {
        ...this.formData.data,
        ...this.updateRow,
      };
    },
    watch: {},
    methods: {
      ...mapActions('saves', {
        handleSave: 'saveData',
      }),
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      /**
       * @handleEvent 处理表单change事件
       * @handleClick 处理表单点击事件
       */
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                // 修改
                if (this.updateRow?.isEdit) {
                  await this.handleUpdate({
                    params: {
                      ...this.formData.data,
                      id: this.updateRow.id,
                    },
                    typeName: 'config-sporadic-config-category',
                  });
                } else {
                  await this.handleSave({
                    params: {
                      ...this.formData.data,
                    },
                    typeName: 'config-sporadic-config-category',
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
