<template>
  <div>
    <elm-form
      className="spaceBetween"
      :ref-obj.sync="formData.ref.ContractBasicMessage"
      :data="formData.data"
      :field-list="fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfoList"
      @handleEvent="handleEvent"
      inline
      label-width="140px"
      label-position="top"
    >
      <template v-slot:form-renterId>
        <div style="display: flex; justify-content: center; align-items: center">
          <el-select
            :value="formData.data.renterId"
            placeholder="请选择乙方"
            @change="
              (val) => {
                handleEvent('renterId', val);
                $set(formData.data, 'renterId', val);
              }
            "
            :disabled="$route.meta.typeName !== 'add'"
          >
            <el-option v-for="{ label, value } in listTypeInfoList.tenantList" :key="value" :label="label" :value="value" />
          </el-select>
          <i
            class="el-icon-plus"
            v-if="$route.meta.typeName === 'add'"
            style="margin-left: 10px; cursor: pointer"
            @click="dialogVisible = true"
          />
        </div>
      </template>
      <template v-slot:form-attachmentUrls>
        <UploadFile
          :disabled="$route.meta.typeName === 'detail'"
          tipText="注：支持文件格式（.pdf）"
          accept=".pdf"
          :acceptList="['application/pdf']"
          acceptListMessage="附件只允许.pdf格式"
          :file-list="formData.data.attachmentUrlsFileList"
          @getFileList="
            (val) => {
              $set(formData.data, 'attachmentUrlsFileList', val);
              $set(formData.data, 'attachmentUrls', val.map((item) => `${item.name}+++++${item.url}`).join(','));
              formData.ref.ContractBasicMessage.validateField('attachmentUrls');
            }
          "
        >
          <el-button size="small" type="primary" :disabled="$route.meta.typeName === 'detail'">点击上传</el-button>
        </UploadFile>
      </template>
      <template v-slot:form-startEndDate>
        <el-date-picker
          :disabled="$route.meta.typeName === 'detail'"
          :value="formData.data.startEndDate"
          valueFormat="yyyy-MM-dd HH:mm:ss"
          type="daterange"
          @input="(val) => $set(formData.data, 'startEndDate', val)"
        />
      </template>
    </elm-form>
    <el-dialog
      @close="handleClick('cancel')"
      title="新增租客"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogVisible"
      width="400px"
    >
      <elm-form
        :ref-obj.sync="renterformData.ref"
        style="padding: 20px 0 10px 0"
        :data="renterformData.data"
        :field-list="renterformData.fieldList"
        :rules="renterformData.rules"
        :list-type-info="listTypeInfoList"
      />
      <div class="foot-operation">
        <el-button type="primary" @click="handleClick('save')">保存</el-button>
        <el-button @click="handleClick('cancel')">取消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { useProjectList } from '@/hooks/event/useProject';
  import { useDictionary } from '@/hooks/data/useDictsData';
  import { formatTime, deepClone } from '@/utils/util';
  import { isValidPhone } from '@/utils/validate';
  import UploadFile from '@/components/UploadFile/index.vue';
  import { FIELD_LIST_BASIC_MESSAGE, FIELD_LIST_RENTER } from '../constant/fields';

  export default {
    // 合同基本信息
    props: {
      formData: {
        default: {},
      },
    },
    components: {
      UploadFile,
    },
    data() {
      return {
        isFirst: true,
        fieldList: FIELD_LIST_BASIC_MESSAGE,
        cacheTenantList: {},
        listTypeInfoList: {
          projectList: {},
          tenantList: {},
          industryList: {},
          idTypeList: {},
          tenantType: {},
        },
        dialogVisible: false,
        renterformData: {
          ref: null,
          data: {
            name: '',
            type: '',
            mobile: '',
            certType: '',
            certNo: '',
            renterCertAddress: '',
          },
          rules: {
            mobile: [
              {
                pattern: isValidPhone.pattern,
                message: '请输入正确的手机号码',
                trigger: ['blur'],
              },
            ],
          },
          fieldList: FIELD_LIST_RENTER,
        },
        curStartEndData: {
          startDate: 0,
          endDate: 0,
        },
      };
    },
    watch: {
      'formData.data.startEndDate': {
        handler(val) {
          if (this.isFirst) {
            this.isFirst = false;
            const { startDate, endDate } = this.formData.data;
            this.curStartEndData = { startDate, endDate };
          }
          if (val) {
            this.$set(this.formData.data, 'startDate', formatTime(val[0]));
            this.$set(this.formData.data, 'endDate', formatTime(val[1]));
            if (this.formData.data.items && this.formData.data.items.length > 0) {
              this.formData.data.items.forEach((item, index) => {
                if (
                  new Date(item.startDate).getTime() < new Date(val[0]).getTime() ||
                  new Date(item.startDate).getTime() > new Date(val[1]).getTime()
                ) {
                  this.$set(this.formData.data.items[index], 'startDate', '');
                }
                if (
                  new Date(item.endDate).getTime() < new Date(val[0]).getTime() ||
                  new Date(item.endDate).getTime() > new Date(val[1]).getTime()
                ) {
                  this.$set(this.formData.data.items[index], 'endDate', '');
                }
              });
            }
          } else {
            this.formData.ref.ContractBasicMessage.validateField('startEndDate');
          }
        },
      },
      'formData.data.projectId': {
        async handler(val) {
          const tList = val
            ? await this.getSelectData({
                apiName: 'getTenantList',
                params: { projectId: val },
                keepRest: true,
              })
            : {};
          this.listTypeInfoList.tenantList = { ...this.cacheTenantList, ...tList };
          if (
            this.$route.meta.typeName === 'renew' ||
            this.$route.meta.typeName === 'modify' ||
            this.$route.meta.typeName === 'detail'
          ) {
            this.listTypeInfoList.projectList[this.formData.data.projectId] = {
              label: this.formData.data.projectName,
              value: this.formData.data.projectId,
            };
          }
        },
      },
      'formData.data.renterId': {
        handler() {
          this.$nextTick(() => this.formData.ref.ContractBasicMessage.validateField('renterId'));
        },
      },
      'listTypeInfoList.tenantList': {
        handler(val) {
          this.$set(this.formData.listTypeInfoList, 'tenantList', deepClone(val));
        },
      },
    },
    async created() {
      // 选项列表
      const PromiseProject = useProjectList();
      const PromiseIndustry = useDictionary('INDSTR');
      const PromiseIdType = useDictionary('IDCTTP');
      const PromiseTenantType = useDictionary('RNTTP');

      const { projectList } = await PromiseProject;
      this.listTypeInfoList.projectList = projectList;
      this.listTypeInfoList.industryList = await PromiseIndustry;
      this.listTypeInfoList.idTypeList = await PromiseIdType;
      this.listTypeInfoList.tenantType = await PromiseTenantType;

      // 详情时禁止更改
      if (this.$route.meta.typeName === 'detail') {
        this.fieldList = deepClone(this.fieldList).map((item) => {
          return {
            ...item,
            el: { ...item.el, disabled: true },
          };
        });
      } else if (this.$route.meta.typeName === 'renew' || this.$route.meta.typeName === 'modify') {
        // 如果是续签或者变更时
        const disabledProps = new Set(['projectId', 'renterId', 'agreeDate']);
        this.fieldList = deepClone(this.fieldList).map((item) => {
          if (disabledProps.has(item.value)) {
            item.el = {
              ...item.el,
              disabled: true,
            };
          }
          return item;
        });
      }
      await this.$nextTick(async () => {
        if (
          this.$route.meta.typeName !== 'add' &&
          this.formData.data.projectId &&
          Object.values(this.listTypeInfoList.tenantList).length === 0
        ) {
          this.listTypeInfoList.tenantList = await this.getSelectData({
            apiName: 'getTenantList',
            params: { projectId: this.formData.data.projectId },
            keepRest: true,
          });
        }
      });
    },

    methods: {
      ...mapActions('selects', ['getSelectData']),
      /**
       * @projectId 选择项目之后，返回乙方租客列表
       * @renterId 选择租客之后，返回对应租客信息
       */
      async handleEvent(ev, val) {
        switch (ev) {
          case 'projectId':
            const resetData =
              this.formData.data._cloneData && val === this.formData.data._cloneData.projectId
                ? deepClone(this.formData.data._cloneData)
                : {
                    renterId: '',
                    renterMobile: '',
                    renterCertType: '',
                    renterCertNo: '',
                    renterCertAddress: '',
                    items: [],
                  };
            this.$set(this.formData, 'data', {
              ...this.formData.data,
              projectName: val ? this.listTypeInfoList.projectList[val].label : '',
              collectionBankId: '',
              collectionBankCode: '',
              ...resetData,
            });
            break;
          case 'renterId':
            if (val) {
              const { mobile, name, certs } = this.listTypeInfoList.tenantList[val];
              this.$set(this.formData, 'data', {
                ...this.formData.data,
                renterName: name,
                renterMobile: mobile,
                renterCertNo: certs?.[0]?.certNo,
                renterCertType: certs?.[0]?.certType,
                renterCertAddress: certs?.[0]?.certAddress,
              });
            } else {
              this.$set(this.formData, 'data', {
                ...this.formData.data,
                renterName: '',
                renterMobile: '',
                renterCertNo: '',
                renterCertType: '',
                renterCertAddress: '',
              });
            }
            break;
          default:
            break;
        }
      },
      handleClick(type) {
        switch (type) {
          case 'save':
            this.renterformData.ref.validate(async (valid) => {
              if (valid) {
                const value = `cache-${Object.values(this.listTypeInfoList.tenantList).length}`;
                this.$set(this.listTypeInfoList.tenantList, value, {
                  ...this.renterformData.data,
                  certs: [
                    {
                      certAddress: this.renterformData.data.renterCertAddress,
                      certNo: this.renterformData.data.certNo,
                      certType: this.renterformData.data.certType,
                    },
                  ],
                  label: this.renterformData.data.name,
                  value,
                });
                this.cacheTenantList[value] = this.listTypeInfoList.tenantList[value];
                this.$set(this.formData.data, 'renterId', value);
                this.handleEvent('renterId', value);
                this.handleClick('cancel');
              }
            });
            break;
          case 'cancel':
            this.renterformData.ref.resetFields();
            this.dialogVisible = false;
            break;
          default:
            break;
        }
      },
    },
  };
</script>
