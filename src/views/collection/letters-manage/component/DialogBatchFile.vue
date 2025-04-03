<template>
  <el-dialog
    title="批量上传附件证据"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="1150px"
    @close="$emit('input', false)"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    :before-close="beforeClose"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      inline
      @handleEvent="handleEvent"
      label-width="100px"
      :disabled="isUploading"
    >
    </elm-form>
    <div v-if="!formData.data.ruleId" style="height: 314px"></div>
    <div v-show="formData.data.ruleId">
      <div class="upload-container">
        <el-tabs v-model="formData.data.type" type="card" :before-leave="beforeLeave">
          <el-tab-pane v-for="(item, index) in listTypeInfo.typeList" :name="item.value" :key="item.value">
            <template #label>
              <div class="tab">
                <div class="tab-label" :tab-index="index + 1">上传{{ item.label }}</div>
                <div class="tab-desc">{{ item.desc }}</div>
              </div>
            </template>
          </el-tab-pane>
        </el-tabs>
        <el-form label-width="80px">
          <el-form-item label="证据上传" required>
            <UploadFile
              ref="uploadFile"
              accept=".png, .jpeg, .jpg"
              :acceptList="['image/jpeg', 'image/jpg', 'image/png']"
              acceptListMessage="仅支持上传jpg/jpeg/png类型的文件,最多上传500个,单个文件大小10M以内"
              :showBtnTip="true"
              :autoUpload="false"
              :showFileList="false"
              :maxSize="10"
              multiple
              :limit="500"
              @getFileList="getFileList"
              :disabled="isUploading"
            >
              <el-button :loading="isUploading" size="small" type="primary" :disabled="isUploading || !tableData.length">{{
                isUploading ? '上传中' : '批量上传'
              }}</el-button>

              <el-button size="small" type="text" @click.stop="showExampleDialog = true" style="margin-left: 20px">
                <svg-icon name="ic_pic" size="13"></svg-icon>
                {{ `${typeText}示例` }}
              </el-button>
            </UploadFile>
            <div v-if="uploadInfo.total">
              <el-progress
                :percentage="uploadInfo.percentage"
                color="#26BDB7"
                :status="uploadInfo.percentage === 100 ? 'success' : undefined"
                style="width: 300px; margin: 5px 0"
              ></el-progress>
              <div>
                上传中，已完成 <span style="color: #26bdb7">{{ uploadInfo.compelete }}</span
                >/<span>{{ uploadInfo.total }}</span
                >，识别成功<span style="color: #26bdb7">{{ uploadInfo.success }}</span
                >个文件，识别失败<span style="color: #f55021">{{ uploadInfo.fail }}</span
                >个文件
                <el-button v-if="uploadInfo.fail" type="primary" plain size="mini" @click="showLog">查看失败原因</el-button>
              </div>
            </div>
          </el-form-item>
        </el-form>
      </div>
      <div class="table-header">
        <p class="statis">
          <span class="label">证据列表</span>
          <span class="content"
            >未上传{{ typeText }}:<span class="num">{{ statisData.falseFlag || 0 }}</span
            >张，已上传{{ typeText }}:<span class="num">{{ statisData.trueFlag || 0 }}</span
            >张</span
          >
        </p>
        <el-select
          v-model="formData.data.uploadFlag"
          clearable
          :placeholder="`${typeText}上传状态`"
          @change="getTableData"
          style="width: 160px"
        >
          <el-option v-for="item in listTypeInfo.uploadStatusList" :key="item.value" :label="item.label" :value="item.value" />
        </el-select>
      </div>
      <elm-vxe-table
        ref="vxeTable"
        v-loading="isLoading"
        border
        max-height="600"
        :columns="tableColumn"
        :data="tableData"
        :total="total"
        :listQuery.sync="params"
        :queryParams="GLOBAL.queryField"
        :highlight-current-row="true"
        @pageChange="getTableData"
        @resizable-change="resizableChange"
      />
    </div>
    <no-edit-table v-if="dialogLogData.show" v-model="dialogLogData.show" :dialogData="dialogLogData"></no-edit-table>

    <!-- 示例弹窗 -->
    <el-dialog
      v-if="currentExample"
      :title="`${currentExample.label}示例`"
      :visible.sync="showExampleDialog"
      width="580px"
      lock-scroll
      class="normal-dialog"
      @close="showExampleDialog = false"
      append-to-body
    >
      <div class="example-content">
        <div class="example-tip">
          <span class="required">*</span><span class="tip">提示:</span>
          {{ currentExample.tip }}
        </div>
        <div class="example-image">
          <img :src="currentExample.imgUrl" alt="示例图片" />
        </div>
      </div>
    </el-dialog>
  </el-dialog>
</template>

<script lang="jsx">
  import Compressor from 'compressorjs';
  import { mapActions } from 'vuex';
  import UploadFile from '@/components/UploadFile/index.vue';
  import api from '../constant/api';
  import ElmBadge from '@/components/Elm-badge/index.vue';
  import { QUERY_DATA } from '@/store/Enums';
  import { useProject } from '@/hooks/event/useProject';
  import { debounce } from '@/utils/util.js';
  import { ossUploadFile } from '@/utils/upload';
  import picHj from '../images/pic_hj.png';
  import picMd from '../images/pic_md.png';
  import picYd from '../images/pic_yd.png';

  export default {
    name: 'DialogBatchFile',
    components: {
      UploadFile,
    },
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    computed: {
      typeText() {
        return this.listTypeInfo.typeList.find((item) => item.value === this.formData.data.type).label;
      },
      uploadInfo() {
        const fileList = this.files[this.formData.data.type];
        let success = 0;
        let fail = 0;
        let total = 0;
        fileList.forEach((file) => {
          if (file.status === 'success') {
            success += 1;
          }
          if (file.status === 'fail') {
            fail += 1;
          }
          total += 1;
        });
        const compelete = success + fail;
        return {
          success,
          fail,
          compelete,
          total,
          percentage: total > 0 ? Math.floor((compelete / total) * 100) : 0,
        };
      },
      currentExample() {
        return this.listTypeInfo.typeList.find((item) => item.value === this.formData.data.type);
      },
    },
    data() {
      const typeList = [
        {
          label: '函件照片',
          value: 'LETTER_EVIDENCE',
          desc: '请上传盖章后的函件照片',

          tip: '拍照时请保持函件平整，拍照角度正对函件，函件四周留有3cm左右空白，否则可能会无法识别',
          imgUrl: picHj,
        },
        {
          label: '面单照片',
          value: 'WAYBILL_EVIDENCE',
          desc: '请上传完成函件照片后再操作',

          tip: '拍照时请保持面单平整，拍照角度正对面单，面单四周留有3cm左右空白，否则可能会无法识别',
          imgUrl: picMd,
        },
        {
          label: '运单截图',
          value: 'TRACE_EVIDENCE',
          desc: '请上传完成面单照片后再操作',

          tip: '请从“快递100-寄件列表/公务件列表-已签收”中点击详情后截图，并确保截图中的快递运单号在示例图中的位置，否则可能会无法识别',
          imgUrl: picYd,
        },
      ];
      return {
        dialogVisible: true,
        listTypeInfo: {
          typeList,
          collectionRuleList: [],
          collectionActionList: [],
          uploadStatusList: [
            {
              label: '未上传',
              value: false,
            },
            {
              label: '已上传',
              value: true,
            },
          ],
        },
        files: typeList.reduce((res, item) => {
          res[item.value] = [];
          return res;
        }, {}),
        isUploading: false,
        formData: {
          ref: null,
          data: {
            type: typeList[0].value,
            actionId: null,
          },
          rules: {},
          fieldList: {
            projectName: {
              label: '物业项目',
              value: 'projectName',
              type: 'input',
              el: {
                clearable: true,
                disabled: true,
              },
            },
            ruleId: {
              label: '催收策略',
              value: 'ruleId',
              type: 'select',
              list: 'collectionRuleList',
              event: 'ruleId',
              required: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
            actionId: {
              label: '催收行为',
              value: 'actionId',
              type: 'select',
              list: 'collectionActionList',
              event: 'actionId',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
            timeList: {
              label: '函件生成时间',
              value: 'timeList',
              type: 'date',
              event: 'timeList',
              el: {
                clearable: true,
                type: 'daterange',
                valueFormat: 'yyyy-MM-dd HH:mm:ss',
                'default-time': ['00:00:00', '23:59:59'],
                'start-placeholder': '起始时间',
                'end-placeholder': '截止时间',
              },
            },
          },
        },
        tableData: [],
        total: 0,
        params: QUERY_DATA,
        isLoading: false,
        tableColumn: [
          {
            label: '计费对象',
            prop: 'chargeObjectName',
            minWidth: 120,
            showOverflowTooltip: true,
          },
          {
            label: '客户名称',
            prop: 'customerName',
            minWidth: 120,
            showOverflowTooltip: true,
            fixed: 'left',
          },
          {
            label: '客户手机号',
            prop: 'customerMobile',
            minWidth: 120,
            showOverflowTooltip: true,
          },
          {
            label: '函件类型',
            prop: 'letterTypeName',
            minWidth: 100,
            showOverflowTooltip: true,
          },
          {
            label: '生成时间',
            prop: 'createTime',
            width: 180,
          },
          {
            label: '函件照片',
            minWidth: 100,
            render: (h, { row }) => {
              return (
                <ElmBadge
                  status={row.letterImgFlag === true ? 'success' : 'error'}
                  text={row.letterImgFlag ? '已上传' : '未上传'}
                />
              );
            },
          },
          {
            label: '面单照片',
            minWidth: 100,
            render: (h, { row }) => {
              return (
                <ElmBadge
                  status={row.waybillImgFlag === true ? 'success' : 'error'}
                  text={row.waybillImgFlag ? '已上传' : '未上传'}
                />
              );
            },
          },
          {
            label: '运单截图',
            minWidth: 100,
            render: (h, { row }) => {
              return (
                <ElmBadge
                  status={row.traceImgFlag === true ? 'success' : 'error'}
                  text={row.traceImgFlag ? '已上传' : '未上传'}
                />
              );
            },
          },
        ],
        statisData: {},
        dialogLogData: {},
        batchFiles: [],
        showExampleDialog: false,
      };
    },
    async created() {
      const { projectId, projectName } = await useProject();
      this.formData.data = { projectId, projectName, ...this.formData.data };
      this.listTypeInfo.collectionRuleList = await this.getSelectData({
        apiName: 'collectionRuleList',
        alias: { label: 'name', value: 'id' },
      });
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async handleEvent(ev, val) {
        switch (ev) {
          case 'ruleId':
            this.formData.data.actionId = null;
            if (val) {
              this.getTableData();
              const { data } = await api.baseApi({ id: val }, 'collectionRuleDetails');
              console.log(data);
              this.listTypeInfo.collectionActionList = data.acts.map((item) => ({
                label: item.collectionActionName,
                value: item.collectionActionId,
              }));
              this.files = this.$options.data().files;
            }
            break;
          case 'actionId':
            this.getTableData();
            this.files = this.$options.data().files;
            break;
          case 'timeList':
            const [startTime, endTime] = val || [];
            this.$set(this.formData.data, 'startTime', startTime);
            this.$set(this.formData.data, 'endTime', endTime);
            this.getTableData();
            this.files = this.$options.data().files;
            break;
          default:
            break;
        }
      },
      async getTableData() {
        this.isLoading = true;
        try {
          const [{ data }, { data: statisData }] = await Promise.all([
            api.baseApi({ ...this.formData.data, ...this.params }, 'uploadEvidenceList'),
            api.baseApi({ ...this.formData.data, ...this.params }, 'uploadEvidenceStatis'),
          ]);
          this.total = data.total;
          this.tableData = data.records;
          this.statisData = statisData;
          this.isLoading = false;
        } catch (error) {
          this.isLoading = false;
        }
      },
      async beforeClose(done) {
        await this.$confirm(`关闭页面后，已上传未识别成功的文件会自动清除`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          customClass: 'danger-msg',
          center: true,
        });
        this.uniqueKey && (await api.get({ uniqueKey: this.uniqueKey }, 'releaseUploadQualification'));
        done();
      },
      beforeLeave() {
        if (this.isUploading) {
          this.$message.warning('请上传完后再操作');
          return false;
        }
        this.$nextTick(this.getTableData);
      },
      getFileList: debounce(function (fileList) {
        this.$refs.uploadFile?.$refs.uploadFile?.clearFiles();
        this.batchFiles.push(...fileList);
        this.uploadFile();
      }, 500),
      async uploadFile() {
        this.isUploading = true;
        this.uniqueKey = Date.now();
        const { data: flag } = await api.get({ uniqueKey: this.uniqueKey }, 'tryGetUploadQualification');
        if (flag) {
          this.files[this.formData.data.type].push(...this.batchFiles);
        } else {
          this.$message.error('当前正在批量上传的用户过多，请10分钟后再试');
        }
        this.batchFiles = [];
        const array = [];
        const fileList = this.files[this.formData.data.type].filter((file) => file.status === 'ready');
        fileList.forEach((file) => {
          const { raw } = file;
          if (!['image/jpeg', 'image/jpg', 'image/png'].includes(raw.type)) {
            file.status = 'fail';
            file.errMsg = '文件格式不为jpg/jpeg/png';
            return;
          }
          const isLimit = raw.size / 1024 / 1024 <= 10;
          if (!isLimit) {
            file.status = 'fail';
            file.errMsg = '文件大于10M';
            return;
          }
          array.push(file);
        });
        // 两个两个传
        const l = 2;
        for (let i = 0; i < array.length / l; i++) {
          if (!this.dialogVisible) return;
          const files = array.slice(i * l, i * l + l);

          // eslint-disable-next-line no-await-in-loop
          await Promise.all(
            files.map(async (file) => {
              await new Promise((resolve) => {
                const now = Date.now();
                // eslint-disable-next-line no-new
                new Compressor(file.raw, {
                  quality: 0.2,
                  success(result) {
                    console.log(`压缩成功，耗时 ${Date.now() - now}ms`, file.raw, '->', result);
                    file.raw = result;
                    resolve();
                  },
                  error(err) {
                    console.log('压缩失败', err.message);
                    resolve();
                  },
                });
              });
              try {
                file.ossUrl = await ossUploadFile(file.raw, { bucketName: 'bz-idc-all' });
              } catch (error) {
                console.log(error);
                file.status = 'fail';
                file.errMsg = error?.message || error || '文件上传失败';
              }
            })
          );
          const params = {
            ...this.formData.data,
            ...this.params,
            uniqueKey: this.uniqueKey,
            files: files.filter((file) => file.ossUrl).map((file) => ({ url: file.ossUrl, fileName: file.name })),
          };
          if (!params.files.length) break;
          const {
            data: { failResultMsgList = [] },
            // eslint-disable-next-line no-await-in-loop
          } = await api
            .baseApi(params, 'uploadAndCheckAttach', {
              timeout: 5 * 60 * 1000,
              noShowErrorMes: true,
            })
            .catch((error) => {
              console.log(error);
              return {
                data: { failResultMsgList: files.map(({ name }) => ({ fileName: name, msg: error?.message || '请求失败' })) },
              };
            });
          files.forEach((file) => {
            const failResult = failResultMsgList.find((item) => item.fileName === file.name);
            if (failResult) {
              file.status = 'fail';
              file.errMsg = failResult.msg;
            } else {
              file.status = 'success';
            }
          });
        }
        await api.get({ uniqueKey: this.uniqueKey }, 'releaseUploadQualification');
        this.uniqueKey = null;
        if (array.find((file) => file.status === 'success')) {
          this.getTableData();
        }
        this.isUploading = false;
      },
      showLog() {
        this.dialogLogData = {
          show: true,
          params: {},
          showPagination: true,
          title: '上传失败原因',
          columns: [
            {
              label: '文件名称',
              prop: 'name',
              showOverflowTooltip: true,
              render: (h, { row }) => {
                return (
                  <el-button
                    type="text"
                    onClick={() => {
                      if (['image/jpeg', 'image/jpg', 'image/png'].includes(row.raw.type)) {
                        const { uploadFile } = this.$refs;
                        if (uploadFile) {
                          uploadFile.imgList = [row.url || URL.createObjectURL(row.raw)];
                          uploadFile.imgViewerVisible = true;
                        }
                      } else if (row.name?.endsWith('.pdf')) {
                        window.open(row.url || URL.createObjectURL(row.raw), '_blank');
                      }
                    }}
                    style="display: contents;"
                  >
                    {row.name}
                  </el-button>
                );
              },
            },
            {
              label: '失败原因',
              prop: 'errMsg',
              showOverflowTooltip: true,
            },
          ],
          useData: this.files[this.formData.data.type].filter((file) => file.status === 'fail'),
          maxHeight: 600,
        };
      },
      resizableChange() {
        this.$nextTick(this.$refs.vxeTable.$refs.elmTable.refreshScroll);
      },
    },
  };
</script>
<style lang="scss" scoped>
  .table-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 15px 0;
    .statis {
      .label {
        font-size: 16px;
        font-weight: bold;
        margin-right: 18px;
        color: #333333;
      }
      .content {
        font-size: 13px;
        color: #666666;
        .num {
          color: #2d73da;
        }
      }
    }
  }
  ::v-deep {
    .upload-container .el-tabs {
      .el-tabs__item {
        height: auto;
        line-height: normal;
        padding: 10px 0 12px 35px !important;
        margin-right: 10px;
        border-radius: 4px 4px 0px 0px;
        width: 320px;
        &:not(.is-active) {
          border-top: 1px solid #fff;
          border-left: 1px solid #fff;
          border-right: 1px solid #fff;
          border-bottom-color: #ddd;
          background: #f8f8f8;
        }
        &.is-active {
          border-top: 1px solid #ddd;
          border-left: 1px solid #ddd;
          border-right: 1px solid #ddd;
        }

        .tab-label {
          font-weight: 600;
          font-size: 16px;
          color: #333333;
          position: relative;
          &::before {
            content: attr(tab-index);
            display: block;
            width: 16px;
            height: 16px;
            background: #2d73da;
            border-radius: 50%;
            text-align: center;
            line-height: 16px;
            color: #fff;
            font-size: 12px;
            position: absolute;
            right: 100%;
            margin: 2px 3px 0 0;
            font-weight: 400;
          }
        }
        .tab-desc {
          font-size: 12px;
          color: #9da1aa;
          margin-top: 8px;
        }
      }
      .el-tabs__nav {
        border: none !important;
      }
    }
  }
  .example-content {
    .example-tip {
      font-size: 13px;
      color: #666666;
      line-height: 20px;
      .required {
        color: #f55023;
      }
      .tip {
        font-weight: 600;
        color: #333333;
      }
    }

    .example-image {
      margin-top: 24px;

      img {
        width: 100%;
        height: auto;
      }
    }
  }
</style>
