<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="400px"
    append-to-body
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      label-width="80px"
    >
      <template v-slot:form-address>
        <UploadFile
          :multiple="false"
          :accept="'.jpg, .png'"
          :acceptList="['image/png', 'image/jpeg']"
          :acceptListMessage="'附件只允许.png和.jpg格式'"
          :maxSize="5"
          :showFileList="false"
          @getFileList="
            (val) => {
              $set(formData.data, 'address', val.length > 0 ? val[val.length - 1].url : '');
              formData.ref.validateField('address');
            }
          "
        >
          <el-image v-if="formData.data.address" :src="formData.data.address" class="avatar" />
          <div v-else class="avatar-uploader">
            <i class="el-icon-plus avatar-uploader-icon"></i>
            <span>上传照片</span>
          </div>
        </UploadFile>
      </template>
    </elm-form>
    <span slot="footer" class="flex-center">
      <el-button type="primary" @click="handleClick('save')">保存</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { useProjectList } from '@/hooks/event/useProject';
  import Api from '../service/api';

  export default {
    name: 'DialogCreate',
    props: {
      dialogData: {
        type: Object,
        default: () => ({}),
      },
    },
    computed: {
      dialogTitle() {
        return this.dialogData?.isEdit ? '编辑' : '新建';
      },
    },
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {
          projectList: [],
        },
        formData: {
          data: {},
          ref: null,
          rules: [],
          btnList: [],
          fieldList: [
            {
              label: '物业项目',
              value: 'projectId',
              type: 'select',
              required: true,
              list: 'projectList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
                disabled: false,
              },
            },
            {
              label: '图片',
              value: 'address',
              type: 'slot',
              required: true,
            },
          ],
        },
      };
    },
    async created() {
      if (this.dialogData?.isEdit) {
        this.formData.data = {
          ...this.formData.data,
          ...this.dialogData.data,
        };
        this.$findItem(this.formData.fieldList, 'projectId').required = false;
        this.$findItem(this.formData.fieldList, 'projectId').el.disabled = true;
      }
      const { projectList } = await useProjectList();
      this.listTypeInfo.projectList = projectList;
    },
    methods: {
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                await Api.baseApi(
                  {
                    ...this.formData.data,
                  },
                  this.dialogData?.isEdit ? 'edit' : 'save'
                );
                this.$message.success('操作成功');
                this.$emit('input', false);
                this.$emit('updateTable');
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
<style lang="scss" scoped>
  .avatar-uploader {
    width: 80px;
    height: 80px;
    background: #00000005;
    border-radius: 2px;
    border: 1px dashed #00000026;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    .avatar-uploader-icon {
      font-size: 18px;
    }
  }
  ::v-deep.avatar {
    overflow: visible;
    img {
      max-height: 80px;
    }
  }
</style>
