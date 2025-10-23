<template>
  <el-dialog
    v-loading="disableSubmit"
    element-loading-text="数据处理中..."
    title="审核意见"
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
      :disabled="disabled"
    >
      <template slot="form-approveFilePath">
        <UploadFile
          :limit="5"
          :accept="'.jpg, .png, .jpeg, .doc, .docx, .pdf, .xls, .xlsx, .csv'"
          :acceptList="[
            'image/jpeg',
            'image/png',
            'application/msword',
            'application/vnd.ms-word',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'application/msexcel',
            'application/vnd.ms-excel',
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'application/pdf',
            'text/csv',
            'application/csv',
          ]"
          :acceptListMessage="'图片只支持：JPG，PNG，JPEG；文件只支持：XLS， XLSX，CSV，DOC，DOCX，PDF'"
          :maxSize="(1024 * 5) / 1024"
          :fileList="form.fileList"
          @getFileList="
            (val) => {
              $set(form, 'fileList', val);
              $set(form, 'approveFilePath', val ? val.map((item) => item.url).join(',') : '');
              $set(form, 'approvalResultFileName', val ? val.map((item) => item.name).join(',') : '');
            }
          "
          :isPreview="disabled"
          :action="fileWithInfoUrl"
        >
          <el-button size="small">上传附件</el-button>
        </UploadFile>
        <div style="font-size: 12px; color: #999; line-height: 20px; margin-top: 10px">
          <div>图片支持：JPG，PNG，JPEG；</div>
          <div>文件支持：XLS， XLSX，CSV，DOC，DOCX，PDF</div>
        </div>
      </template>
    </elm-form>
    <span slot="footer" class="dialog-footer">
      <el-button v-if="!disabled" type="primary" @click="handleClick('save')">提交</el-button>
      <el-button @click="handleClick('cancel')">{{ !disabled ? '取消' : '关闭' }}</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import Api from '../service/api';
  import { fileWithInfoUrl } from '@/api/upload';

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
          isApproveAggreeTypeList: [
            { label: '同意', value: true },
            { label: '拒绝', value: false },
          ],
        },
        form: {
          isApproveAggree: true,
          fileList: [],
        },
        formData: {
          ref: null,
          rules: {},
          fieldList: [
            {
              label: '审核结果',
              value: 'isApproveAggree',
              type: 'radio',
              required: true,
              list: 'isApproveAggreeTypeList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
            },
            {
              label: '审核意见',
              value: 'approveComent',
              type: 'input',
              required: true,
              el: {
                clearable: true,
                placeholder: '请输入审核意见',
                type: 'textarea',
                style: {
                  width: '100%',
                },
              },
            },
            {
              label: '附件',
              value: 'approveFilePath',
              type: 'slot',
            },
          ],
        },
        disableSubmit: false,
        fileWithInfoUrl,
      };
    },
    computed: {
      isBatchApprove() {
        return !!this.dialogData.isBatchApprove;
      },
      disabled() {
        return (
          this.dialogData.data.approvalResultStatus !== 0 &&
          this.dialogData.data.approvalResultStatus !== 3 &&
          !this.isBatchApprove
        );
      },
    },
    created() {
      const { approvalResultOpinion, approvalResultStatus, approvalResultFilePath, approvalResultFileName } =
        this.dialogData.data;
      const urls = approvalResultFilePath?.split(',').filter(Boolean) ?? [];
      const names = approvalResultFileName?.split(',') ?? [];
      this.form = {
        ...this.form,
        approveComent: approvalResultOpinion,
        approveFilePath: approvalResultFilePath,
        approvalResultFileName,
        isApproveAggree: approvalResultStatus !== 2,
        fileList: urls.map((url, index) => {
          return {
            url,
            name: names[index],
            status: 'success',
          };
        }),
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      async handleEvent(evName, value) {
        console.log(evName, value);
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
              const { approveComent, approveFilePath, approvalResultFileName, isApproveAggree } = this.form;
              if (this.isBatchApprove) {
                await Api.reviewApi(
                  {
                    approveComent,
                    approveFilePath,
                    approvalResultFileName,
                    approveItemId: this.dialogData.data.selectedRows.map((row) => row.id),
                    isApproveAggree,
                    isBatchApprove: true,
                    targetServerType: 'bop-charge',
                  },
                  'approveBathItem'
                );
              } else {
                await Api.reviewApi(
                  {
                    approveComent,
                    approveFilePath,
                    approvalResultFileName,
                    approveItemId: this.dialogData.data.id,
                    isApproveAggree,
                    isBatchApprove: false,
                    targetServerType: 'bop-charge',
                  },
                  'approveItem'
                );
              }
              this.$message.success('操作成功');
              this.$emit('input', false);
              if (!this.isBatchApprove) this.getTableData();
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
