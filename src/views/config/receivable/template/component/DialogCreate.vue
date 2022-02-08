<template>
  <el-dialog
    @close="handleClick('cancel')"
    title="新建模板"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogData.show"
    width="600px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      label-position="left"
      label-width="auto"
      @handleClick="handleClick"
    />
    <span slot="footer" class="flex-center">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick>提 交</el-button>
      <el-button @click="$set(dialogData, 'show', false)">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import { TEMPLATE_TYPE_LIST } from '../constant/fields.jsx';

  export default {
    name: 'DialogForm',
    props: {
      dialogData: {
        type: Object,
        default: () => ({}),
      },
    },
    data() {
      return {
        listTypeInfo: {
          templateTypeList: TEMPLATE_TYPE_LIST,
        },
        formData: {
          ref: null,
          data: {
            name: '',
            type: '',
            tplContentJson: '',
          },
          rules: {},
          fieldList: [
            {
              label: '模板名称',
              value: 'name',
              type: 'input',
              required: true,
              el: {
                clearable: true,
                style: {
                  width: '100%',
                },
              },
            },
            {
              label: '模板类型',
              value: 'type',
              type: 'select',
              required: true,
              placeholder: '请选择模板类型',
              list: 'templateTypeList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
                filterable: true,
                style: {
                  width: '100%',
                },
              },
            },
            {
              label: '模板内容',
              value: 'tplContentHtml',
              required: true,
              type: 'input',
              el: {
                type: 'textarea',
                clearable: true,
                autosize: { minRows: 8, maxRows: 10 },
                style: {
                  width: '100%',
                },
              },
            },
          ],
        },
      };
    },
    mounted() {
      if (this.dialogData?.isEdit) {
        const { name, type, contentHtml: tplContentHtml } = this.dialogData.data;
        this.formData.data = {
          name,
          type,
          tplContentHtml,
        };
      }
    },

    watch: {},

    methods: {
      ...mapActions('table', ['getTableData']),
      ...mapActions('saves', {
        handleSave: 'saveData',
      }),
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                if (this.dialogData?.isEdit) {
                  const params = { ...this.formData.data, id: this.dialogData?.data?.id };
                  await this.handleUpdate({ params });
                } else {
                  await this.handleSave({
                    params: this.formData.data,
                  });
                }
                this.$emit('input', false);
              }
            });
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
<style lang="scss" scoped>
  .examine-dialog-content {
    padding: 0px 20px;
    .examine-dialog-item {
      font-size: 15px;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #666666;
      line-height: 32px;
    }
  }
</style>
