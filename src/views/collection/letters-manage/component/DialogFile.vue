<template>
  <el-dialog
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    :width="updateRow.source === 'batchUpload' ? '800px' : '550px'"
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
      @handleEvent="handleEvent"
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
          @success="(res, file) => saveRecord(res, file)"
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
    <vxe-table-template
      v-if="updateRow.source === 'batchUpload'"
      :table-data="tableData"
      :is-loading="isLoading"
      :pad="15"
      :tableColumns="tableColumn"
      :isShowPager="false"
      :maxHeight="580"
    />
    <div v-if="updateRow.source === 'upload' && formData.data.attachType === 'EMSFACEVENEER'" v-loading="collectionLetterLoading">
      <el-image v-show="!collectionLetterLoading" :src="collectionLetterUrl" :preview-src-list="[collectionLetterUrl]"></el-image>
    </div>
    <template v-slot:footer>
      <el-button type="primary" @click="handleClick('save')" :loading="disableSubmit">保存</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </template>
  </el-dialog>
</template>

<script lang="jsx">
  import UploadFile from '@/components/UploadFile/index.vue';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import api from '../constant/api';
  import ElmBadge from '@/components/Elm-badge/index.vue';
  import { useProject } from '@/hooks/event/useProject';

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
              event: 'attachType',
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
        tableData: [],
        isLoading: false,
        tableColumn: [
          {
            title: '文件名称',
            field: 'attachFileName',
            render: (h, { row }) => {
              return (
                <el-button type="text" on-click={() => window.open(row.attachFileUrl)}>
                  {row.attachFileName}
                </el-button>
              );
            },
          },
          {
            title: '文件大小',
            field: 'attachFileSize',
            render: (h, { row }) => {
              return (
                <span>
                  {row.attachFileSize > 1024 * 1024
                    ? `${(row.attachFileSize / 1024 / 1024).toFixed(2)}MB`
                    : `${(row.attachFileSize / 1024).toFixed(0)}kb`}
                </span>
              );
            },
          },
          {
            title: '函件数',
            field: 'bizNum',
          },
          {
            title: '上传状态',
            field: 'uploadState',
            render: (h, { row }) => {
              const { text, status } = {
                0: {
                  text: '未知',
                },
                1: {
                  text: '上传成功',
                  status: 'success',
                },
                '-1': {
                  text: '上传失败',
                  status: 'error',
                },
              }[row.uploadState];
              return <ElmBadge status={status} text={text}></ElmBadge>;
            },
          },
          {
            title: '识别状态',
            field: 'identifyState',
            render: (h, { row }) => {
              const { text, status } = {
                0: {
                  text: '未知',
                },
                1: {
                  text: '已识别',
                  status: 'success',
                },
                '-1': {
                  text: '未识别',
                  status: 'error',
                },
              }[row.identifyState];
              return <ElmBadge status={status} text={text}></ElmBadge>;
            },
          },
        ],
        collectionLetterLoading: false,
        collectionLetterUrl: '',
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
          SEALLAWYERLETTER: {
            label: '律师函',
            value: 'SEALLAWYERLETTER',
          },
          CLTLETTER: {
            label: '催收函',
            value: 'CLTLETTER',
          },
        };
        await this.getTableData();
        // this.formData.fieldList.attachType.show = false;
      } else {
        this.listTypeInfo.typeList = await useDictionary('UPLOAD');
      }
    },
    methods: {
      async getTableData() {
        this.isLoading = true;
        try {
          const { data } = await api.baseApi({ id: useProject().projectId }, 'fileListByProject');
          this.tableData = data;
          this.isLoading = false;
        } catch (error) {
          this.isLoading = false;
        }
      },
      async saveRecord(res, file) {
        console.log(res, file);
        const isSuccess = res.errorCode === 0;
        await api.baseApi(
          {
            attachFileName: file.name,
            attachFileSize: file.size,
            attachFileUrl: isSuccess ? res.data : '',
            attachType: 'TempAttach',
            collectionLetterId: 0,
            projectId: useProject().projectId,
            uploadState: isSuccess ? 1 : -1,
          },
          'fileSaveRecord'
        );
        await this.getTableData();
      },
      async handleEvent(ev, val) {
        switch (ev) {
          case 'attachType':
            if (this.updateRow.source === 'upload' && val === 'EMSFACEVENEER') {
              this.collectionLetterLoading = true;
              const res = await api.baseApi({ id: this.updateRow.id }, 'getUrl');
              this.collectionLetterUrl = res?.data;
              this.collectionLetterLoading = false;
            }
            break;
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
                const { attachType, files } = this.formData.data;
                if (!files || !files.length || !files[0].url) {
                  this.$message.warning('请先上传文件');
                  return;
                }
                this.disableSubmit = true;
                try {
                  const res = await api.baseApi(
                    {
                      attachFileName: files[0].name,
                      attachFileUrl: files[0].url,
                      attachType: attachType || 'SEALED_LAWYER_LETTER',
                      collectionLetterId: this.updateRow.id,
                      projectId: useProject().projectId,
                    },
                    this.updateRow.source
                  );
                  /* 如果是盖章律师函，会返回ocr校验结果。
                  checkResult  校验结果 true通过 false不通过
                  如果不通过，会返回错误信息errorVOList */
                  if (
                    this.updateRow.source === 'upload' &&
                    attachType === 'SEALLAWYERLETTER' &&
                    res?.data?.checkResult === false
                  ) {
                    const msg = res.data.errorVOList?.map((item) => item.msg).join(';') || '校验结果不通过';
                    this.$message.error(msg);
                    throw new Error(msg);
                  }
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
