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
            <UploadFile
              :disabled="$route.meta.typeName === 'detail'"
              tipText="注：上传图片不能超过20M"
              accept=".png, .jpeg, .jpg, .gif"
              :acceptList="['image/jpeg', 'image/jpg', 'image/png', 'image/gif']"
              acceptListMessage="上传图片只允许 jpg/jpeg/gif/png 格式"
              :maxSize="20"
              :file-list="formData.data.invoiceAttachmentUrlsFileList"
              @getFileList="
                (val) => {
                  $set(formData.data, 'invoiceAttachmentUrlsFileList', val);
                  $set(formData.data, 'invoiceAttachmentUrls', val.map((item) => `${item.name}+++++${item.url}`).join(','));
                }
              "
            >
              <el-button size="small" type="primary" :disabled="$route.meta.typeName === 'detail'">点击上传</el-button>
            </UploadFile>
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
  import UploadFile from '@/components/UploadFile/index.vue';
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
    components: {
      UploadFile,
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
      'formData.data.projectId': {
        async handler(val) {
          this.listTypeInfoList.bankList = val
            ? await this.getSelectData({
                apiName: 'bankList',
                keepRest: true,
                params: { projectId: this.formData.data.projectId },
              })
            : {};
          this.$set(this.formData, 'data', {
            ...this.formData.data,
            collectionBankId: '',
            collectionBankCode: '',
          });
        },
      },
    },
    async created() {
      this.invoiceTypeList = await useDictionary('INVCTP');
      this.$set(this.formData.data, 'invoiceType', this.formData.data.invoiceType || 'NONE');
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
