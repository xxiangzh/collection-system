<template>
  <div>
    <div class="title-container pb-20">
      <div class="title">差错详情</div>
    </div>
    <elm-vxe-table
      border
      :columns="columns"
      :data="[updateRow]"
      :highlight-current-row="false"
      :max-height="500"
      :row-config="{ height: 62 }"
    />
    <template v-if="isEdit || updateRow.reconResult === 'HAND'">
      <div class="title-container pb-20">
        <div class="title">核销详情</div>
      </div>
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        :btnList="formData.btnList"
        label-width="100px"
        inline
        @handleEvent="handleEvent"
        @handleClick="handleClick"
        :disabled="!isEdit"
      >
        <template slot="form-upload">
          <UploadFile
            :accept="'*'"
            :acceptList="[]"
            :acceptListMessage="''"
            :maxSize="50"
            :fileList="fileList"
            @getFileList="
              (val) => {
                fileList = val;
                formData.ref.validateField('upload');
              }
            "
            isPreview
          >
            <el-button size="small" type="primary">点击上传</el-button>
          </UploadFile>
          <div class="upload-tip">
            1.允许上传文件大小不得超过50M.
            <br />
            2.支持上传文件格式为：doc、xls、mpp、ppt、vsd、txt、rar、zip、jpg、bmp、
            docx、xlsx、pptx、xml、png、wmv、asf、avi、fly、tmp、jpeg、cad、rpt、dwg、pdf、mpg
          </div>
        </template>
        <template slot="form-table">
          <elm-vxe-table
            border
            :columns="columnsSerial"
            :data="tableData"
            :highlight-current-row="false"
            :max-height="500"
            :row-config="{ height: 62 }"
            @radio-change="radioChange"
          />
        </template>
      </elm-form>
    </template>
    <template v-if="!isEdit">
      <div class="title-container pb-15">
        <div class="title">日志</div>
      </div>
      <elm-vxe-table border :columns="logColumns" :data="logData" :highlight-current-row="false" :max-height="500" />
    </template>
  </div>
</template>

<script>
  import { COLUMNS_DETAIL, COLUMNS_DETAIL_LOG, COLUMNS_SERIAL } from '../constant/columns';
  import api from '../service/api';

  export default {
    props: {
      updateRow: {
        type: Object,
        default: () => ({}),
      },
      isEdit: {
        type: Boolean,
        default: true,
      },
    },
    data() {
      return {
        listTypeInfo: {},
        columns: COLUMNS_DETAIL,
        logColumns: COLUMNS_DETAIL_LOG,
        form: {},
        fileList: [],
        formData: {
          ref: null,
          rules: {},
          btnList: [{ label: '查询', type: 'primary', event: 'search' }],
        },
        logData: [],
        showType: '',
        columnsSerial: COLUMNS_SERIAL,
        tableData: [],
        selectedData: null,
      };
    },
    computed: {
      fieldList() {
        const biz = this.showType === 'BIZ';
        const cha = this.showType === 'CHA';
        return [
          cha && {
            label: '支付订单号',
            value: '_serialNo',
            type: 'input',
            el: {
              clearable: true,
            },
          },
          cha && {
            label: '交易流水号',
            value: '_externalSerialNo',
            type: 'input',
            el: {
              clearable: true,
            },
          },
          cha && {
            type: 'button',
            className: 'form-item--btns',
          },
          cha && {
            type: 'slot',
            value: 'table',
            className: 'table-line',
          },
          biz && {
            label: '手续费',
            value: 'fee',
            type: 'input',
            required: true,
            el: {
              clearable: true,
            },
            'v-inputLimit': { limit: 2, type: '+', min: 0 },
          },
          biz && {
            label: '交易流水号',
            value: 'externalTradeNo',
            type: 'input',
            required: true,
            el: {
              clearable: true,
            },
          },
          {
            type: 'slot',
            value: 'line',
            className: 'one-line',
          },
          {
            label: '核销原因',
            value: 'chargeOffReason',
            type: 'input',
            required: true,
            el: {
              type: 'textarea',
              rows: 4,
              'show-word-limit': true,
              maxlength: 225,
              clearable: true,
            },
          },
          {
            type: 'slot',
            value: 'line1',
            className: 'one-line',
          },
          {
            label: '核销凭证',
            value: 'upload',
            type: 'slot',
          },
        ].filter(Boolean);
      },
    },
    async created() {
      if (!this.isEdit) {
        const { data } = await api.baseApi({ ...this.updateRow }, 'logList');
        this.logData = data;
        if (data.length) {
          this.form = data[data.length - 1];
          this.showType = this.form.reconResult;
          this.fileList = this.form.chargeOffAdd
            .split(';')
            .filter(Boolean)
            .map((url) => {
              return { url, name: new URL(url).searchParams.get('name') };
            });
        }
      } else {
        this.showType = this.updateRow.reconResult;
      }
    },
    methods: {
      async getTableData() {
        const { _serialNo, _externalSerialNo } = this.form;
        const { data } = await api.baseApi(
          {
            serialNo: _serialNo,
            externalSerialNo: _externalSerialNo,
          },
          'getPaySerial'
        );
        this.selectedData = null;
        this.tableData = [data];
      },
      radioChange({ newValue }) {
        this.selectedData = newValue;
      },
      // eslint-disable-next-line no-unused-vars
      async handleEvent(evName, val) {
        switch (evName) {
          default:
            break;
        }
      },
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            this.getTableData();
            break;
          case 'save':
            await Promise.all([this.formData.ref.validate()]);
            if (this.showType === 'CHA' && !this.selectedData) {
              return this.$message.warning('请选择数据');
            }
            this.loading = true;
            const { id } = this.updateRow;
            try {
              let params = {
                ...this.form,
                chargeOffAdd: this.fileList
                  .filter((file) => file.url)
                  .map((file) => {
                    const url = new URL(file.url);
                    url.searchParams.set('name', file.name);
                    return url.href;
                  })
                  .join(';'),
                id,
              };
              if (this.showType === 'CHA') {
                const { serialNo, externalSerialNo, fee } = this.selectedData;
                params = { ...params, serialNo, externalTradeNo: externalSerialNo, fee };
              }
              await api.baseApi(params, 'handDispose');
              this.$message.success('操作成功');
              this.loading = false;
              this.$emit('input', false);
              this.$emit('refreshTable');
            } catch (error) {
              this.loading = false;
            }
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  .title-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 15px;
    .title {
      font-size: 16px;
      font-weight: bold;
      color: #333333;
      line-height: 22px;
      padding-left: 10px;
      border-left: 3px solid #2d73da;
    }
  }
  ::v-deep {
    .elm-form {
      .wid_100 {
        width: 100%;
      }
      .el-form-item {
        &.one-line {
          width: 100%;
          height: 1px;
          margin-bottom: 0px !important;
        }
        &.table-line {
          width: 100%;
          > .el-form-item__content {
            width: 100%;
          }
        }
      }
    }
  }
  .upload-tip {
    width: 400px;
    font-size: 12px;
    color: #9da1aa;
    line-height: 17px;
    margin-top: 10px;
  }
</style>
