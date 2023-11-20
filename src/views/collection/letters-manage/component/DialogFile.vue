<template>
  <el-dialog
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="550px"
    @close="handleClick('cancel')"
  >
    <elm-form
      v-loading="disableSubmit"
      element-loading-text="保存中..."
      element-loading-background="rgba(255, 255, 255, 0.6)"
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      @handleClick="handleClick"
      label-width="80px"
    >
      <template v-slot:form-files>
        <UploadFile
          v-if="updateRow.source === 'batchUpload'"
          :limit="1"
          accept=".pdf"
          :acceptList="['application/pdf']"
          acceptListMessage="仅支持上传PDF类型的文件"
          :showBtnTip="true"
          @getFileList="
            (val) => {
              $set(formData.data, 'files', val);
            }
          "
        >
          <el-button size="small" type="primary">点击上传</el-button>
        </UploadFile>
        <UploadFile
          v-else
          :limit="1"
          accept=".png, .jpeg, .jpg, .gif, .pdf"
          :acceptList="['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'application/pdf']"
          acceptListMessage="仅支持上传PNG、GIF、JPG、JPEG、PDF类型的文件"
          :showBtnTip="true"
          @getFileList="
            (val) => {
              $set(formData.data, 'files', val);
            }
          "
        >
          <el-button size="small" type="primary">点击上传</el-button>
        </UploadFile>
      </template>
    </elm-form>
    <template v-slot:footer>
      <el-button type="primary" @click="handleClick('save')" :loading="disableSubmit">保存</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </template>
  </el-dialog>
</template>

<script>
  import UploadFile from '@/components/UploadFile/index.vue';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import api from '../constant/api';

  export default {
    name: 'DialogFile',
    components: {
      UploadFile,
    },
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        // 禁止重复提交
        disableSubmit: false,
        listTypeInfo: {
          typeList: [],
        },
        formData: {
          ref: null,
          data: {},
          rules: {},
          fieldList: {
            attachType: {
              label: '附件类型',
              value: 'attachType',
              type: 'select',
              list: 'typeList',
              required: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
            files: {
              label: '附件',
              value: 'files',
              type: 'slot',
              required: true,
            },
          },
        },
      };
    },
    computed: {
      dialogTitle() {
        return this.updateRow.source === 'batchUpload' ? '批量上传' : '上传附件';
      },
    },
    async created() {
      if (this.updateRow.source === 'batchUpload') {
        this.listTypeInfo.typeList = {
          SEALEDLAWYERLETTER: {
            label: '盖章律师函',
            value: 'SEALEDLAWYERLETTER',
          },
          CLTLETTER: {
            label: '催收律师函',
            value: 'CLTLETTER',
          },
        };
        // this.formData.fieldList.attachType.show = false;
      } else {
        this.listTypeInfo.typeList = await useDictionary('UPLOAD');
      }
    },
    methods: {
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                const { attachType, files } = this.formData.data;
                if (!files || !files.length || !files[0].url) {
                  this.$message.warning('请先上传文件');
                  return;
                }
                this.disableSubmit = true;
                try {
                  await api.baseApi(
                    {
                      attachFileName: files[0].name,
                      attachFileUrl: files[0].url,
                      attachType: attachType || 'SEALED_LAWYER_LETTER',
                      collectionLetterId: this.updateRow.id,
                    },
                    this.updateRow.source
                  );
                  this.$message.success('保存成功');
                  this.$emit('input', {
                    value: false,
                    refresh: true,
                  });
                } catch (error) {
                  this.disableSubmit = false;
                }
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
