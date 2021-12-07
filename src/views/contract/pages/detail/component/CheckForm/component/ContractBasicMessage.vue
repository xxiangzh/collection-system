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
        <div slot="tip" class="el-upload__tip" style="line-height: 1; margin: 0 0 10px 0">
          注：支持文件格式（.jpg 、.png、.docx、.pdf、.pptx）
        </div>
        <el-upload
          ref="eluploadAttachmentUrls"
          accept=".jpg, .png, .doc, .docx, .pdf, .pptx, .ppt"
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
          :file-list="formData.data.attachmentUrlsFileList"
        >
          <el-button size="small" type="primary" :disabled="$route.meta.typeName === 'detail'">点击上传</el-button>
        </el-upload>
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
  import { fileUrl } from '@/api/upload';
  import { getToken } from '@/utils/auth';
  import { isValidPhone } from '@/utils/validate';
  import { FIELD_LIST_BASIC_MESSAGE, FIELD_LIST_RENTER } from '../constant/fields';

  export default {
    // 合同基本信息
    props: {
      formData: {
        default: {},
      },
    },
    data() {
      return {
        fileUrl,
        fieldList: FIELD_LIST_BASIC_MESSAGE,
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
          data: {},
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
      'formData.data.startEndDate': {
        handler(val) {
          this.$set(this.formData.data, 'startDate', formatTime(val[0]));
          this.$set(this.formData.data, 'endDate', formatTime(val[1]));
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
          this.listTypeInfoList.tenantList = { ...this.formData.data.tenantList, ...tList };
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
          if (disabledProps.has(item.value)) item.el.disabled = true;
          return item;
        });
      }
      await this.$nextTick(async () => {
        if (this.formData.data.projectId && Object.values(this.listTypeInfoList.tenantList).length === 0) {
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
            this.$set(this.formData, 'data', {
              ...this.formData.data,
              projectName: val ? this.listTypeInfoList.projectList[val].label : '',
              renterId: '',
              renterMobile: '',
              renterCertType: '',
              renterCertNo: '',
              renterCertAddress: '',
            });
            break;
          case 'renterId':
            if (val) {
              console.log(this.listTypeInfoList.tenantList[val]);
              const { certNo, certType, mobile, name, renterCertAddress } = this.listTypeInfoList.tenantList[val];
              this.$set(this.formData, 'data', {
                ...this.formData.data,
                renterName: name,
                renterMobile: mobile,
                renterCertNo: certNo,
                renterCertType: certType,
                renterCertAddress,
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
      // 文件上传前校验
      handleBeforUpload(file) {
        const acceptList = [
          'application/pdf',
          'application/msword',
          'application/vnd.ms-powerpoint',
          'application/vnd.openxmlformats-officedocument.presentationml.presentation',
          'image/png',
          'image/jpeg',
        ];
        if (!acceptList.includes(file.type)) {
          this.$message.error('附件只允许.jpg, .png, .doc, .docx, .pdf, .pptx, .ppt格式');
          return false;
        }
      },
      async handleSuccess(res, file, fileList) {
        const fList = fileList
          .filter((item) => item.response && item.response.errorCode === 0)
          .map((item) => {
            return { ...item, url: item.response.data };
          });
        this.$set(this.formData.data, 'attachmentUrlsFileList', fList);
        if (res.errorCode !== 0) {
          this.$message.error(`${file.name}：${res.message}`);
          this.$refs.eluploadAttachmentUrls.handleRemove(file);
        }
      },
      handleError(err, file, fileList) {
        console.log(err, file, fileList, 'error');
      },
      setFileList(file, fileList) {
        const fList = fileList.map((item) => {
          return { ...item, url: item.response ? item.response.data : '' };
        });
        this.$set(this.formData.data, 'attachmentUrlsFileList', fList);
      },
      handleClick(type) {
        switch (type) {
          case 'save':
            this.renterformData.ref.validate(async (valid) => {
              if (valid) {
                const value = `cache-${Object.values(this.listTypeInfoList.tenantList).length}`;
                this.listTypeInfoList.tenantList[value] = {
                  ...this.renterformData.data,
                  label: this.renterformData.data.name,
                  value,
                };
                this.$set(this.formData.data, 'tenantList', {
                  ...this.formData.data.tenantList,
                  [value]: this.listTypeInfoList.tenantList[value],
                });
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
