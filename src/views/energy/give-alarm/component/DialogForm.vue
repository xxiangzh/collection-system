<template>
  <el-dialog
    :title="dialogTitle"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog page"
    :class="{ disabled }"
    :visible.sync="dialogVisible"
    width="800px"
  >
    <el-tabs v-if="disabled" v-model="activeTab" class="mb-15">
      <el-tab-pane label="抄表记录" name="1"></el-tab-pane>
      <el-tab-pane label="修改记录" name="2"></el-tab-pane>
    </el-tabs>
    <elm-form
      v-show="activeTab === '1'"
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      label-width="110px"
      @handleEvent="handleEvent"
      inline
      :disabled="disabled"
    >
      <template slot="form-usage">
        <div style="width: 240px; position: relative">
          <el-input :value="usage" disabled></el-input>
          <div
            v-if="usage > parseFloat(form.costWarnThreshold)"
            style="position: absolute; font-size: 12px; color: #f55023; line-height: 12px; left: 0; top: 34px"
            >本期用量超过预警值{{ form.costWarnThreshold }}</div
          >
        </div>
      </template>
      <template slot="form-readingOssUrl">
        <UploadFile
          :multiple="false"
          :action="fileWithInfoUrl"
          :accept="'.jpg, .png'"
          :acceptList="['image/png', 'image/jpeg']"
          :acceptListMessage="'附件只允许.png和.jpg格式'"
          :showFileList="false"
          @getFileList="
            (val) => {
              form.readingOssUrl = val.length > 0 ? val[val.length - 1].url : '';
            }
          "
          :disabled="disabled"
          :beforeUpload="beforeUpload"
        >
          <el-image
            v-if="form.readingOssUrl"
            :src="form.readingOssUrl"
            :preview-src-list="disabled ? [form.readingOssUrl] : []"
            class="avatar"
          />
          <div v-else class="avatar-uploader">
            <i class="el-icon-plus avatar-uploader-icon"></i>
            <span>上传照片</span>
          </div>
        </UploadFile>
      </template>
    </elm-form>
    <elm-table
      v-show="activeTab === '2'"
      border
      :columns="logColumns"
      :data="logList"
      :highlight-current-row="false"
      row-key="rowKey"
      :max-height="700"
    />
    <span v-if="!disabled" slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick :loading="submitLoading">提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { FIELD_LIST } from '../constant/fields.jsx';
  import Api from '../service/api';
  import { fileWithInfoUrl } from '@/api/upload';
  import { formatTime } from '@/utils/util.js';

  export default {
    name: 'DialogForm',
    components: {},
    props: {
      dialogData: {
        type: Object,
        default: () => ({}),
      },
    },
    data() {
      return {
        dialogVisible: true,
        form: {
          chargeObjectName: null,
        },
        listTypeInfo: {},
        formData: {
          ref: null,
          rules: {},
          btnList: [],
          fieldList: [],
        },
        submitLoading: false,
        activeTab: '1',

        logColumns: [
          {
            type: 'index',
            label: '序号',
            width: 80,
          },
          {
            label: '修改内容',
            prop: 'content',
            showOverflowTooltip: true,
          },
          {
            label: '操作人',
            prop: 'createBy',
            width: 100,
            showOverflowTooltip: true,
          },
          {
            label: '修改时间',
            prop: 'createTime',
            width: 160,
            showOverflowTooltip: true,
          },
        ],
        logList: [],

        fileWithInfoUrl,
        beforeUpload(file) {
          return new Promise((resolve) => {
            const index = file.name?.lastIndexOf('.');
            const newFile = new File(
              [file],
              index > -1
                ? `${`田丁抄表-${formatTime(new Date(), '{y}-{m}-{d}')}-${Date.now()}`}${file.name.slice(index)}`
                : file.name,
              {
                type: file.type,
              }
            );
            resolve(newFile);
          });
        },
      };
    },
    computed: {
      dialogTitle() {
        return this.form.isEdit ? '修改' : '查看';
      },
      disabled() {
        return !this.form.isEdit;
      },
      usage() {
        const { lastTimeReading, currentMonthReading, magnification } = this.form;
        return this.Big(currentMonthReading || 0)
          .minus(lastTimeReading || 0)
          .times(magnification || 1)
          .toNumber();
      },
    },
    watch: {
      activeTab(val) {
        if (val === '2') {
          this.getLogList();
        }
      },
    },
    created() {
      this.formData.fieldList = FIELD_LIST;
      const form = { ...this.form, ...this.dialogData };
      Object.keys(form).forEach((key) => {
        if (form[key] == null) {
          form[key] = '-';
        }
      });
      this.form = form;
      console.log({ ...this.form });
    },
    methods: {
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      ...mapActions('table', ['getTableData']),
      async getLogList() {
        const { data } = await Api.baseApi({ id: this.form.id }, 'logList');
        this.logList = data;
      },
      handleEvent(evName) {
        switch (evName) {
          case 'lastTimeReading':
          case 'currentMonthReading':
            const { lastTimeReading, currentMonthReading, magnification } = this.form;
            this.form.usage = this.Big(currentMonthReading || 0)
              .minus(lastTimeReading || 0)
              .times(magnification || 1)
              .toNumber();
            this.form.usage = this.form.usage > 0 ? this.form.usage : 0;
            break;
          case 'receivableMonth':
            const date = new Date(this.form.receivableMonth);
            this.form.feeMonth = formatTime(new Date(date.setMonth(date.getMonth() - 1)), '{y}-{m}');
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
                const { currentMonthReading, lastTimeReading, id, readingOssUrl, receivableMonth } = this.form;
                if (this.Big(currentMonthReading).lt(lastTimeReading)) {
                  return this.$message.warning('本期读数不能小于上期读数');
                }
                try {
                  this.submitLoading = true;

                  const params = {
                    currentMonthReading,
                    lastTimeReading,
                    id,
                    readingOssUrl,
                    recMonth: receivableMonth,
                  };
                  const { data } = await Api.baseApi(params, 'checkMulti');
                  if (data === true) {
                    await this.$confirm(
                      '<div style="text-align: center;">该仪表已关联多条抄表记录，所有数据都将会被修改。<br />是否确认修改？</div>',
                      '提示',
                      {
                        dangerouslyUseHTMLString: true,
                        confirmButtonText: '确认',
                        cancelButtonText: '取消',
                        customClass: 'danger-msg small-btn',
                      }
                    );
                  }
                  await this.handleUpdate({
                    params,
                  });
                  // this.getTableData();
                  // this.$message.success('操作成功');
                  this.handleClick('cancel');
                } catch (error) {
                  this.submitLoading = false;
                  console.log(error);
                }
              }
            });
            break;
          case 'cancel':
            this.dialogVisible = false;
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
  .normal-dialog.disabled::v-deep {
    .el-dialog__body {
      padding-top: 5px;
    }
  }
  ::v-deep .el-form-item.one-line {
    width: 100%;
    height: 1px;
    background: #eee;
  }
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
