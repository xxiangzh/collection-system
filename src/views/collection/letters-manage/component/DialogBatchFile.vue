<template>
  <el-dialog
    title="批量上传附件证据"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="1150px"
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
      @handleEvent="handleEvent"
      label-width="80px"
    >
    </elm-form>
    <div v-show="formData.data.ruleId">
      <div class="upload-container">
        <el-tabs v-model="formData.data.type" type="card">
          <el-tab-pane v-for="(item, index) in listTypeInfo.typeList" :name="item.value" :key="item.value">
            <template #label>
              <div class="tab">
                <div class="tab-label"
                  ><span>{{ index + 1 }}</span
                  >上传{{ item.label }}</div
                >
                <div class="tab-desc">{{ item.desc }}</div>
              </div>
            </template>
          </el-tab-pane>
        </el-tabs>
        <UploadFile
          accept=".png, .jpeg, .jpg"
          :acceptList="['image/jpeg', 'image/jpg', 'image/png']"
          acceptListMessage="仅支持上传jpg/jpeg/png类型的文件,最多上传500个,单个文件大小10M以内"
          :showBtnTip="true"
        >
          <el-button size="small" type="primary">批量上传</el-button>
        </UploadFile>
      </div>
      <div class="table-header">
        <p class="statis">
          <span class="label">证据列表</span>
          <span class="content"
            >未上传{{ typeText }}:<span class="num">{{ statisData.falseFlag }}</span
            >张，已上传{{ typeText }}:<span class="num">{{ statisData.trueFlag }}</span
            >张</span
          >
        </p>
        <el-select v-model="formData.data.uploadFlag" :placeholder="`${typeText}上传状态`" @change="getTableData">
          <el-option v-for="item in listTypeInfo.uploadStatusList" :key="item.value" :label="item.label" :value="item.value" />
        </el-select>
      </div>
      <elm-vxe-table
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
      />
    </div>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import UploadFile from '@/components/UploadFile/index.vue';
  import api from '../constant/api';
  import ElmBadge from '@/components/Elm-badge/index.vue';
  import { QUERY_DATA } from '@/store/Enums';
  import { useProject } from '@/hooks/event/useProject';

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
      // 是否物业费抵扣
      typeText() {
        return this.listTypeInfo.typeList.find((item) => item.value === this.formData.data.type).label;
      },
    },
    data() {
      return {
        dialogVisible: true,
        // 禁止重复提交
        disableSubmit: false,
        listTypeInfo: {
          typeList: [
            {
              label: '函件照片',
              value: 'LETTER_EVIDENCE',
              desc: '请上传盖章后的函件照片',
            },
            {
              label: '面单照片',
              value: 'WAYBILL_EVIDENCE',
              desc: '请上传完成函件照片后再操作',
            },
            {
              label: '运单截图',
              value: 'TRACE_EVIDENCE',
              desc: '请上传完成面单照片后再操作',
            },
          ],
          collectionRuleList: [],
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
        formData: {
          ref: null,
          data: {
            type: 'LETTER_EVIDENCE',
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
      handleEvent(ev, val) {
        switch (ev) {
          case 'ruleId':
            if (val) {
              this.getTableData();
            }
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
    },
  };
</script>
<style lang="scss" scoped>
  .table-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 20px 0;
    .statis {
      .label {
        font-size: 16px;
        font-weight: bold;
        margin-right: 18px;
      }
      .content {
        font-size: 13px;
        color: #666666;
        &.num {
          color: #2d73da;
        }
      }
    }
  }
</style>
