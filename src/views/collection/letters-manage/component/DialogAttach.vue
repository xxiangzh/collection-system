<template>
  <el-dialog
    title="上传证据"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="996px"
    @close="handleClick('cancel')"
  >
    <!-- 上传须知 -->
    <div class="upload-notice">
      <div class="notice-title">上传须知</div>
      <div class="notice-content">
        <ul>
          <li>
            单户上传附件证据图时，系统不会校验图片是否对应当前客户，
            <span class="notice-title">上传前请确保证据照片属于该客户！</span>
          </li>
          <li>每个附件证据图仅支持上传一张，重新上传会覆盖之前上传的图片；</li>
          <li>上传面单照片时不会自动识别运单号保存至系统中。</li>
        </ul>
      </div>
    </div>

    <!-- 客户信息 -->
    <div class="customer-info">
      <div class="info-title">客户信息</div>
      <div class="info-content">
        <div class="info-grid">
          <div
            v-for="(item, index) in infoList"
            :key="index"
            class="info-item"
            :style="{ flex: `0 0 calc(100% / 3 * ${item.span || 1})` }"
          >
            <span class="label">{{ item.label }}：</span>
            <span class="value">
              <ElmBadge
                v-if="item.field === 'isPrint'"
                :status="updateRow.isPrint === true ? 'success' : ''"
                :text="updateRow.isPrint ? '已打印' : '未打印'"
              />
              <ElmBadge
                v-else-if="item.field === 'isSendEms'"
                :status="updateRow.isSendEms === true ? 'success' : ''"
                :text="updateRow.isSendEms ? '已下单' : '未下单'"
              />
              <ElmBadge
                v-else-if="item.field === 'sendStatus'"
                :status="updateRow.sendStatus === 'DOWN' ? 'success' : ''"
                :text="updateRow.sendStatusText"
              />
              <template v-else>{{ updateRow[item.field] }}</template>
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- 运单号上传 -->
    <div class="customer-info">
      <div class="info-title">运单号上传</div>
      <div class="info-content">
        <el-form
          :model="form"
          ref="form"
          :rules="{
            waybillNo: [{ required: true, message: '请输入运单单号' }],
          }"
          inline
        >
          <el-form-item label="运单号" prop="waybillNo" required>
            <el-input v-model="form.waybillNo" placeholder="请输入运单单号" clearable style="width: 240px"></el-input>
          </el-form-item>
        </el-form>
      </div>
    </div>

    <!-- 照片上传区域 -->
    <div class="upload-section">
      <div class="upload-title">
        照片上传 <span class="upload-tip">仅支持上传jpg/jpeg/png类型的文件,单个文件大小10MB以内</span>
      </div>
      <el-row :gutter="30">
        <el-col :span="8" v-for="(item, index) in typeList" :key="index">
          <div class="upload-area">
            <div class="area-title">
              {{ item.label }}
              <example :type="item.value" />
            </div>
            <UploadFile
              :ref="`uploadFile${index}`"
              accept=".png, .jpeg, .jpg"
              :acceptList="['image/jpeg', 'image/jpg', 'image/png']"
              acceptListMessage="仅支持上传jpg/jpeg/png类型的文件,单个文件大小10MB以内"
              :showBtnTip="false"
              :autoUpload="true"
              :showFileList="false"
              :maxSize="10"
              :multiple="false"
              :limit="500"
              :data="{
                bucketName: 'bz-idc-all', // 每个项目需要自己的桶
                dir: 'default/',
              }"
              @getFileList="getFileList(item, $event)"
              :beforeUpload="() => beforeUpload(item)"
              @error="uploadError(item)"
            >
              <div
                :class="['upload-container', { 'is-uploading': item.isUploading }]"
                v-loading="item.isUploading"
                element-loading-text="上传中"
                element-loading-spinner="el-icon-loading"
                element-loading-background="rgba(0, 0, 0, 0.8)"
                @click="(e) => item.isUploading && e.stopPropagation()"
              >
                <div v-if="!item.url" class="upload-placeholder">
                  <i class="el-icon-plus"></i>
                  <div class="upload-text">上传图片</div>
                </div>
                <template v-else>
                  <img :src="item.url" alt="" />
                  <div class="upload-holder" @click.stop>
                    <i class="el-icon-zoom-in" @click="preview(`uploadFile${index}`, item.url)"></i>
                    <div class="upload-holder-text" @click="reUpload(`uploadFile${index}`)">
                      <i class="el-icon-upload2"></i>
                      重新上传
                    </div>
                  </div>
                </template>
              </div>
            </UploadFile>
          </div>
        </el-col>
      </el-row>
    </div>

    <template v-slot:footer>
      <el-button type="primary" @click="handleClick('save')" :loading="disableSubmit">保存</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </template>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import Example from './Example.vue';
  import api from '../constant/api';

  export default {
    name: 'DialogFile',
    components: {
      Example,
    },
    props: {
      updateRow: {
        type: Object,
        default: () => ({}),
      },
    },
    data() {
      return {
        dialogVisible: true,
        // 禁止重复提交
        disableSubmit: false,
        infoList: [
          { label: '物业项目', field: 'projectName' },
          { label: '计费对象', field: 'chargeObjectName' },
          { label: '客户名称', field: 'customerName' },
          { label: '手机号', field: 'customerMobile' },
          { label: '收件地址', field: 'receiverAddress', span: 2 },
          { label: '打印状态', field: 'isPrint' },
          { label: '下单状态', field: 'isSendEms' },
          { label: '邮寄状态', field: 'sendStatus' },
        ],
        typeList: [
          {
            label: '函件照片',
            value: 'LETTER_EVIDENCE',
          },
          {
            label: '面单照片',
            value: 'WAYBILL_EVIDENCE',
          },
          {
            label: '运单截图',
            value: 'TRACE_EVIDENCE',
          },
        ],
        form: {},
      };
    },
    created() {
      this.typeList = this.typeList.map((item) => {
        const { attachFileUrl, attachFileName } =
          this.updateRow.commentFileS.find((file) => file.attachType === item.value) ?? {};
        return {
          ...item,
          url: attachFileUrl,
          oldUrl: attachFileUrl,
          fileName: attachFileName,
          isUploading: false,
        };
      });
      this.form = {
        waybillNo: this.updateRow.waybillNo,
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            await this.$refs.form.validate();
            const fileList = this.typeList
              .filter((item) => item.url && item.url !== item.oldUrl)
              .map((item) => ({
                url: item.url,
                fileName: item.fileName,
                type: item.value,
              }));
            if (fileList.length) {
              await api.baseApi(
                {
                  fileList,
                  letterId: this.updateRow.id,
                  waybillNo: this.form.waybillNo,
                },
                'uploadAttachDirect'
              );
              this.getTableData();
            }
            this.$message.success('保存成功');
            this.handleClick('cancel');
            break;
          case 'cancel':
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
      getFileList(item, fileList) {
        item.isUploading = false;
        const { url, name } = fileList[fileList.length - 1] ?? {};
        if (url) {
          item.url = url;
          item.fileName = name;
        }
      },
      preview(ref, url) {
        const [uploadFile] = this.$refs[ref];
        if (uploadFile) {
          uploadFile.imgList = [url];
          uploadFile.imgViewerVisible = true;
        }
      },
      reUpload(ref) {
        const [uploadFile] = this.$refs[ref];
        if (uploadFile) {
          uploadFile.$refs.uploadFile?.$refs['upload-inner']?.handleClick();
        }
      },
      beforeUpload(item) {
        item.isUploading = true;
      },
      uploadError(item) {
        item.isUploading = false;
      },
    },
  };
</script>

<style lang="scss" scoped>
  .upload-notice {
    background: #f3f6fb;
    border-radius: 4px;
    padding: 10px;
    margin-bottom: 20px;

    .notice-title {
      font-weight: 600;
      color: $--color-primary;
      line-height: 28px;
    }

    .notice-content {
      ul {
        margin: 0;
        padding: 0;

        li {
          color: #666666;
          line-height: 28px;
          display: flex;
          align-items: center;

          &::before {
            content: '';
            display: inline-block;
            width: 5px;
            height: 5px;
            background: $--color-primary;
            border-radius: 50%;
            margin: 0 10px 0 2px;
          }
        }
      }
    }
  }

  .customer-info {
    margin-bottom: 20px;

    .info-title {
      font-weight: 600;
      font-size: 16px;
      color: #333333;
      line-height: 22px;
    }

    .info-content::v-deep {
      .el-form {
        padding-top: 15px;
        border-bottom: 1px solid #eeeeee;
      }
    }

    .info-grid {
      display: flex;
      flex-wrap: wrap;
      padding: 15px 0 20px;
      border-bottom: 1px solid #eeeeee;
      row-gap: 15px;
    }

    .info-item {
      display: flex;
      align-items: center;
      line-height: 20px;

      .label {
        color: #666;
        white-space: nowrap;
      }

      .value {
        color: #333;
      }
    }
  }

  .upload-section {
    .upload-title {
      display: flex;
      align-items: center;
      font-weight: 600;
      font-size: 16px;
      color: #333333;
      line-height: 22px;
      margin-bottom: 24px;
      column-gap: 14px;

      .upload-tip {
        font-weight: 400;
        font-size: 12px;
        color: #9da1aa;
      }
    }

    .upload-area {
      background: #f7f7f7;
      border-radius: 8px;
      padding: 3px 10px 20px 15px;
      .area-title {
        margin-bottom: 10px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-weight: 600;
        color: #333333;
        line-height: 20px;
      }

      .upload-container {
        width: 120px;
        height: 120px;
        border-radius: 2px;
        position: relative;
        .upload-placeholder {
          width: 100%;
          height: 100%;
          background: #ffffff;
          border: 1px solid #ebebeb;
          color: #333333;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;

          .el-icon-plus {
            font-size: 14px;
          }

          .upload-text {
            line-height: 20px;
            margin-top: 10px;
          }
        }
        img {
          width: 100%;
          height: 100%;
        }
        &.is-uploading {
          cursor: default;
          * {
            display: none !important;
          }
        }
        .upload-holder {
          display: none;
          width: 100%;
          height: 100%;
          background: rgba(51, 51, 51, 0.5);
          position: absolute;
          top: 0;
          left: 0;
          cursor: auto;
          .el-icon-zoom-in {
            color: #fff;
            font-size: 18px;
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            cursor: pointer;
          }
          .upload-holder-text {
            position: absolute;
            background: rgba(51, 51, 51, 0.75);
            color: rgba(255, 255, 255, 0.75);
            bottom: 0;
            left: 0;
            width: 100%;
            height: 32px;
            display: flex;
            align-items: center;
            justify-content: center;
            column-gap: 10px;
            cursor: pointer;
          }
        }
        &:hover {
          .upload-holder {
            display: block;
          }
        }
      }
    }
  }
</style>
