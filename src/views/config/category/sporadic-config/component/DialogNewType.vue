<template>
  <el-dialog
    :title="title"
    lock-scroll
    class="normal-dialog form-dialog"
    :visible.sync="dialogVisible"
    width="430px"
    @close="handleClick('cancel')"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      label-width="110px"
    >
      <!-- class="form-col-2" -->
    </elm-form>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick>提 交</el-button>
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
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {},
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
    computed: {
      title() {
        return this.updateRow?.isEdit ? '修改收费类别' : '新建收费类别';
      },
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
                  const { id, code, description, name } = this.formData.data;
                  await this.handleUpdate({
                    params: {
                      id,
                      code,
                      description,
                      name,
                      orderBuzCode: '03',
                    },
                  });
                } else {
                  await this.handleSave({
                    params: {
                      ...this.formData.data,
                      orderBuzCode: '03',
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
