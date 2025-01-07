<template>
  <div>
    <div v-if="tipText" slot="tip" class="el-upload__tip" style="line-height: 1; margin: 0 0 10px 0">
      {{ tipText }}
    </div>
    <el-upload
      :ref="refName"
      :accept="accept"
      :disabled="disabled"
      :limit="limit"
      :headers="headers"
      :action="action"
      :auto-upload="autoUpload"
      :data="data"
      :multiple="multiple"
      :before-upload="handleBeforUpload"
      :on-remove="setFileList"
      :on-change="setFileList"
      :on-success="handleSuccess"
      :on-error="handleError"
      :on-exceed="handleExceed"
      :file-list="fileList"
      :show-file-list="showFileList"
      :on-preview="handlePreview"
    >
      <slot />
      <div v-if="showBtnTip" class="el-upload__tip" slot="tip">注：{{ acceptListMessage }}</div>
    </el-upload>
    <ElImageViewer
      ref="imgViewer"
      v-if="imgViewerVisible"
      :on-close="() => (imgViewerVisible = false)"
      :url-list="imgList"
      :zIndex="9999"
      :initialIndex="0"
    />
  </div>
</template>

<script>
  import ElImageViewer from 'element-ui/packages/image/src/image-viewer.vue';
  import { getToken } from '@/utils/auth';
  import { fileUrl } from '@/api/upload';

  function isImage(filename) {
    const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp'];
    const extension = filename?.split('.').pop().toLowerCase();
    return imageExtensions.includes(extension);
  }

  export default {
    name: 'UploadFile',
    components: {
      ElImageViewer,
    },
    props: {
      refName: {
        type: String,
        default: 'uploadFile',
      },
      limit: {
        type: Number,
        default: 999,
      },
      tipText: {
        type: String,
      },
      fileList: {
        type: Array,
        default: () => [],
      },
      disabled: {
        type: Boolean,
        default: false,
      },
      accept: {
        type: String,
        default: '.jpg, .png, .doc, .docx, .pdf, .pptx, .ppt, .txt',
      },
      action: {
        type: String,
        default: fileUrl,
      },
      autoUpload: {
        type: Boolean,
        default: true,
      },
      data: {
        type: Object,
        default: () => {
          return {
            bucketName: 'bz-core-all', // 每个项目需要自己的桶
            dir: 'default/',
          };
        },
      },
      // 限制文件大小
      maxSize: {
        type: Number,
        default: 5,
      },
      acceptList: {
        type: Array,
        default: () => [
          'application/pdf',
          'application/msword',
          'application/vnd.ms-powerpoint',
          'application/vnd.openxmlformats-officedocument.presentationml.presentation',
          'image/png',
          'image/jpeg',
          'text/plain',
        ],
      },
      acceptListMessage: {
        type: String,
        default: '附件只允许.jpg, .png, .doc, .docx, .pdf, .pptx, .ppt格式, .txt格式',
      },
      showBtnTip: {
        type: Boolean,
        default: false,
      },
      showFileList: {
        type: Boolean,
        default: true,
      },
      multiple: {
        type: Boolean,
        default: true,
      },
      beforeUpload: Function,
      isPreview: Boolean,
    },
    data() {
      return {
        imgViewerVisible: false,
        imgList: [],
      };
    },
    computed: {
      headers() {
        return {
          Authorization: `bearer ${getToken()}`,
        };
      },
    },
    methods: {
      // 文件上传前校验
      handleBeforUpload(file) {
        if (this.acceptList.length > 0 && !this.acceptList.includes(file.type)) {
          this.$message.error(this.acceptListMessage);
          return false;
        }
        const isLimit = file.size / 1024 / 1024 <= this.maxSize;
        if (!isLimit) {
          this.$message.error(`上传文件大小不能超过${this.maxSize < 1 ? `${this.maxSize * 1024}kb` : `${this.maxSize}MB`}`);
          return false;
        }
        if (this.beforeUpload) {
          return this.beforeUpload(file);
        }
      },
      async handleSuccess(res, file, fileList) {
        this.$emit('success', res, file, fileList);
        // 全都存起来，不符合的去掉
        const fList = fileList
          .filter((item) => item.response && item.response.errorCode === 0)
          .map((item) => {
            return { ...item, url: item.response.data };
          });
        this.$emit('getFileList', fList);
        // this.$set(this.formData.data, 'attachmentUrlsFileList', fList);
        if (res.errorCode !== 0) {
          this.$message.error(`${file.name}：${res.message}`);
          this.$refs[this.refName].handleRemove(file);
        }
      },
      handleError(err, file, fileList) {
        this.$emit('error', err, file, fileList);
        console.log(err, file, fileList, 'error');
      },
      handleExceed() {
        this.$message.error(`上传文件数量不能超过${this.limit}个`);
      },
      setFileList(file, fileList) {
        const fList = fileList.map((item) => {
          return { ...item, url: item.response ? item.response.data : '' };
        });
        this.$emit('getFileList', fList);
        // this.$set(this.formData.data, 'attachmentUrlsFileList', fList);
      },
      handlePreview(file) {
        if (!this.isPreview) return;
        if (this.isPreview && isImage(file.url)) {
          this.imgList = [file.url];
          this.imgViewerVisible = true;
        } else {
          const a = document.createElement('a');
          a.href = file.url;
          a.download = file.name;
          a.target = '_blank';
          a.click();
        }
      },
    },
  };
</script>

<style></style>
