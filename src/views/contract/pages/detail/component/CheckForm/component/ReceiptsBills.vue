<template>
  <div>
    <div class="receiptsBills">
      <div class="bankBox">
        <div class="bankTitleBox">
          <span class="boxTitle">银行托收</span>
          <el-checkbox :value="formData.data.isCollection" @change="changeBank" :disabled="$route.meta.typeName === 'detail'" />
        </div>
        <elm-form
          :ref-obj.sync="formData.ref.ReceiptsBillsBank"
          :data="formData.data"
          :field-list="fieldList.bankFieldList"
          :rules="formData.rules"
          :list-type-info="listTypeInfoList"
          @handleEvent="handleEvent"
          label-width="140px"
          label-position="top"
        />
      </div>
      <el-divider direction="vertical" />
      <div class="invoiceBox">
        <div>
          <span class="boxTitle">开票信息</span>
          <el-radio-group :value="formData.data.invoiceType" @input="changeInvoice" :disabled="$route.meta.typeName === 'detail'">
            <el-radio :label="value" v-for="{ label, value } in invoiceTypeList" :key="value">{{ label }}</el-radio>
          </el-radio-group>
        </div>
        <elm-form
          :ref-obj.sync="formData.ref.ReceiptsBillsInvoice"
          :data="formData.data"
          :field-list="fieldList.invoiceFieldList"
          :rules="formData.rules"
          :list-type-info="listTypeInfoList"
          inline
          label-width="140px"
          label-position="top"
        >
          <template v-slot:form-invoiceAttachmentUrls>
            <div slot="tip" class="el-upload__tip" style="line-height: 1; margin: 0 0 10px 0">注：上传图片不能超过20M</div>
            <el-upload
              ref="eluploadInvoice"
              accept=".png, .jpeg, .jpg, .gif"
              :disabled="$route.meta.typeName === 'detail'"
              :headers="headers"
              :action="fileUrl"
              :auto-upload="true"
              :data="{
                bucketName: 'bz-core-all', // 每个项目需要自己的桶
                dir: 'default/',
              }"
              multiple
              :before-upload="handleBeforUpload"
              :on-remove="setFileList"
              :on-change="setFileList"
              :on-success="handleSuccess"
              :on-error="handleError"
              :file-list="formData.data.invoiceAttachmentUrlsFileList"
            >
              <el-button size="small" type="primary" :disabled="$route.meta.typeName === 'detail'">点击上传</el-button>
            </el-upload>
          </template>
        </elm-form>
      </div>
    </div>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData';
  import { deepClone } from '@/utils/util';
  import { fileUrl } from '@/api/upload';
  import { getToken } from '@/utils/auth';
  import { FIELD_LIST_BANK_COLLECTION, FIELD_LIST_GENERAL_INVOICE, FIELD_LIST_SPECIAL_INVOICE } from '../constant/fields';

  export default {
    // 收款及票据
    props: {
      formData: {
        default: {
          data: {},
        },
      },
    },
    data() {
      return {
        fileUrl,
        invoiceTypeList: [],
        fieldList: {
          bankFieldList: [],
          invoiceFieldList: [],
        },
        listTypeInfoList: {
          bankList: [],
        },
      };
    },
    computed: {
      headers() {
        return {
          Authorization: `bearer ${getToken()}`,
        };
      },
    },
    watch: {
      'formData.data.invoiceType': {
        handler(curType) {
          this.watchInvoiceType(curType);
        },
      },
      'formData.data.isCollection': {
        handler(val) {
          this.watchIsCollection(val);
        },
      },
    },
    async created() {
      this.invoiceTypeList = await useDictionary('INVCTP');
      this.$set(this.formData.data, 'invoiceType', this.formData.data.invoiceType || 'NONE');
      this.listTypeInfoList.bankList = await this.getSelectData({
        apiName: 'bankList',
        keepRest: true,
      });

      if (this.formData.data.projectId) {
        this.watchInvoiceType(this.formData.data.invoiceType);
        this.watchIsCollection(this.formData.data.isCollection);
      }
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      watchInvoiceType(invoiceType) {
        switch (invoiceType) {
          case 'COMMON':
            this.fieldList.invoiceFieldList = deepClone(FIELD_LIST_GENERAL_INVOICE).map((item) => {
              if (item.value === 'invoiceTaxIdNo') item.required = false;
              return item;
            });
            break;
          case 'SPECIAL':
            this.fieldList.invoiceFieldList = [...FIELD_LIST_GENERAL_INVOICE, ...FIELD_LIST_SPECIAL_INVOICE];
            break;
          default:
            this.fieldList.invoiceFieldList = [];
            break;
        }
        // 详情时禁止更改
        if (this.$route.meta.typeName === 'detail') {
          this.fieldList.invoiceFieldList = deepClone(this.fieldList.invoiceFieldList).map((item) => {
            return {
              ...item,
              el: { ...item.el, disabled: true },
            };
          });
        }
      },
      watchIsCollection(isCollection) {
        this.fieldList.bankFieldList = isCollection ? FIELD_LIST_BANK_COLLECTION : [];
        // 详情时禁止更改
        if (this.$route.meta.typeName === 'detail') {
          this.fieldList.bankFieldList = deepClone(this.fieldList.bankFieldList).map((item) => {
            return {
              ...item,
              el: { ...item.el, disabled: true },
            };
          });
        }
      },
      changeBank(val) {
        this.$set(this.formData.data, 'isCollection', val);
        this.fieldList.bankFieldList.forEach((item) => {
          this.$set(this.formData.data, item.value, '');
        });
      },
      changeInvoice(val) {
        this.$set(this.formData.data, 'invoiceType', val);
        this.fieldList.invoiceFieldList.forEach((item) => {
          this.$set(this.formData.data, item.value, '');
        });
      },
      // 文件上传前校验
      handleBeforUpload(file) {
        const acceptList = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
        if (!acceptList.includes(file.type)) {
          this.$message.error('上传图片只允许 jpg/jpeg/gif/png 格式');
          return false;
        }
      },
      async handleSuccess(res, file, fileList) {
        const fList = fileList
          .filter((item) => item.response && item.response.errorCode === 0)
          .map((item) => {
            return { ...item, url: item.response.data };
          });
        this.$set(this.formData.data, 'invoiceAttachmentUrlsFileList', fList);
        if (res.errorCode !== 0) {
          this.$message.error(`${file.name}：${res.message}`);
          this.$refs.eluploadInvoice.handleRemove(file);
        }
      },
      handleError(err, file, fileList) {
        console.log(err, file, fileList, 'error');
      },
      setFileList(file, fileList) {
        const fList = fileList.map((item) => {
          return { ...item, url: item.response ? item.response.data : '' };
        });
        this.$set(this.formData.data, 'invoiceAttachmentUrlsFileList', fList);
      },
      /**
       * @collectionBankId 选择开户行之后，返回对应银行信息
       */
      async handleEvent(ev, val) {
        switch (ev) {
          case 'collectionBankId':
            this.$set(this.formData.data, 'collectionBankCode', val ? this.listTypeInfoList.bankList[val].code : '');
            break;

          default:
            break;
        }
      },
    },
  };
</script>
<style lang="scss" scoped>
  ::v-deep .receiptsBills {
    display: flex;
    justify-content: space-between;
    align-items: stretch;

    // 银行托收
    .bankBox {
      width: 28%;
      flex-shrink: 0;
      .bankTitleBox {
        display: flex;
        justify-content: space-between;
      }
      .el-form-item__content {
        .el-select,
        .el-input {
          width: 100%;
        }
      }
    }

    // 开票信息
    .invoiceBox {
      flex-grow: 1;
      .el-form {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
      }
      .el-form-item {
        width: 43%;
        .el-form-item__content {
          .el-select,
          .el-input {
            width: 100%;
          }
        }
      }
    }
    .el-form {
      margin-top: 20px;
    }
    .boxTitle {
      font-size: 16px;
      color: #1b355a;
      font-weight: bold;
      margin-right: 10px;
    }
    .el-divider--vertical {
      margin: 0 3.7%;
      height: auto;
    }
  }
</style>
CONTRACT-MANAGE
