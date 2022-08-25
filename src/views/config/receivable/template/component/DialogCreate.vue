<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="title"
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
      @handleEvent="handleEvent"
    >
      <template v-slot:form-file>
        <el-upload
          action="#"
          :http-request="handleFileSuccess"
          accept=".html"
          :file-list="fileList"
          :limit="limit"
          :style="{ width: '200px' }"
          :on-remove="handleRemove"
          :before-upload="beforeAvatarUpload"
          :on-exceed="handleExceed"
        >
          <el-button size="small">选取文件</el-button>
          <div slot="tip" class="el-upload__tip">只能上传{{ limit }}个html文件</div>
        </el-upload>
      </template>
    </elm-form>
    <!-- <el-input v-model="formData.data.file" /> -->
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
        limit: 1,
        listTypeInfo: {
          templateTypeList: TEMPLATE_TYPE_LIST,
        },
        fileList: [], // 上传的文件列表
        formData: {
          ref: null,
          data: {
            name: '',
            type: '',
            tplContentHtml: '',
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
              event: 'templateType',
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
              label: '模板文件上传',
              value: 'file',
              type: 'slot',
              // required: true,
            },
            {
              label: '模板内容',
              value: 'tplContentHtml',
              required: true,
              type: 'input',
              show: false,
              el: {
                type: 'textarea',
                clearable: true,
                autosize: { minRows: 8, maxRows: 10 },
                style: {
                  width: '100%',
                },
              },
            },
            {
              label: '备注栏自定义',
              value: 'templateComment',
              type: 'input',
              show: false,
              el: {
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
        const { name, type, contentHtml: tplContentHtml, fileName } = this.dialogData.data;
        this.formData.data = {
          ...this.formData.data,
          name,
          type,
          tplContentHtml,
        };
        this.handleItemShow();
        if (tplContentHtml) {
          this.fileList = [
            {
              name: fileName || `${name}.html`,
              url: '',
            },
          ];
          this.formData.data.file = tplContentHtml;
        }
      }
    },
    computed: {
      title() {
        return this.dialogData?.isEdit ? '修改模板' : '新建模板';
      },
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
      handleExceed() {
        this.$message.error(`上传文件数量不能超过${this.limit}个`);
      },
      beforeAvatarUpload(file) {
        const fileName = file.name.substring(file.name.lastIndexOf('.') + 1);
        if (fileName !== 'html') {
          this.$message.warning('只能上传html文件');
          return false;
        }
      },
      handleFileSuccess({ file }) {
        const reader = new FileReader();
        reader.readAsText(file, 'utf-8');
        reader.onload = () => {
          this.$nextTick(() => {
            this.formData.data.file = reader.result;
            this.formData.data.tplContentHtml = reader.result;
            this.formData.data.fileName = file.name;
          });
        };
      },
      handleRemove() {
        this.formData.data.file = '';
        this.formData.data.tplContentHtml = '';
        this.fileList = [];
      },
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                if (!this.formData.data.file) {
                  this.$message.warning('上传文件为空');
                  return;
                }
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

      handleEvent(ev, val) {
        console.log(ev, val);
        switch (ev) {
          case 'templateType':
            this.handleItemShow();
            break;
          default:
            break;
        }
      },

      handleItemShow() {
        const list = ['payment_notice', 'receipt', 'sporadic'];
        this.formData.fieldList.forEach((item) => {
          if (item.value === 'templateComment') {
            item.show = list.includes(this.formData.data.type);
          }
        });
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
