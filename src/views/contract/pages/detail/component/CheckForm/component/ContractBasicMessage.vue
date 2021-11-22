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
      <template v-slot:form-attachmentUrls>
        <el-upload
          :disabled="$route.meta.typeName === 'detail'"
          action="#"
          accept=".pdf"
          multiple
          :http-request="({ file }) => uploadRequest(file)"
          :before-upload="handleBeforUpload"
          :on-remove="handleRemove"
          :on-change="handleChange"
          :on-error="handleError"
          :on-success="handleSuccess"
          :file-list="formData.data.attachmentUrlsFileList"
        >
          <el-button size="small" type="primary" :disabled="$route.meta.typeName === 'detail'">点击上传</el-button>
        </el-upload>
      </template>
    </elm-form>
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { useProjectList } from '@/hooks/event/useProject';
  import { useDictionary } from '@/hooks/data/useDictsData';
  import { formatTime, deepClone } from '@/utils/util';
  import Api from '../service/api';
  import { FIELD_LIST_BASIC_MESSAGE } from '../constant/fields';

  export default {
    // 合同基本信息
    props: {
      formData: {
        default: {},
      },
    },
    data() {
      return {
        fieldList: FIELD_LIST_BASIC_MESSAGE,
        listTypeInfoList: {
          projectList: {},
          tenantList: {},
          industryList: {},
          idTypeList: {},
        },
      };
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
          this.listTypeInfoList.tenantList = val
            ? await this.getSelectData({
                apiName: 'getTenantList',
                params: { projectId: val },
                keepRest: true,
              })
            : [];
        },
      },
    },
    async created() {
      // 选项列表
      const PromiseProject = useProjectList();
      const PromiseIndustry = useDictionary('INDSTR');
      const PromiseIdType = useDictionary('IDCTTP');

      const { projectList } = await PromiseProject;
      this.listTypeInfoList.projectList = projectList;
      this.listTypeInfoList.industryList = await PromiseIndustry;
      this.listTypeInfoList.idTypeList = await PromiseIdType;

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
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      uploadRequest(file) {
        Api.fileUploadUrl({ file })
          .then(() => {
            console.log('value');
          })
          .catch((err) => {
            console.log(err);
          });
      },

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
              const { certNo, certType, mobile, name } = this.listTypeInfoList.tenantList[val];
              this.$set(this.formData, 'data', {
                ...this.formData.data,
                renterName: name,
                renterMobile: mobile,
                renterCertNo: certNo,
                renterCertType: certType,
              });
            } else {
              this.$set(this.formData, 'data', {
                ...this.formData.data,
                renterName: '',
                renterMobile: '',
                renterCertNo: '',
                renterCertType: '',
              });
            }
            break;
          default:
            break;
        }
      },
      // 文件上传前校验
      handleBeforUpload(file) {
        console.log(file);
        const acceptList = ['application/pdf'];
        if (!acceptList.includes(file.type)) {
          this.$message.error('附件只允许 pdf 格式');
          return false;
        }
      },
      handleChange(file, fileList) {
        console.log(file);
        console.log(fileList);
      },
      handleError(err, file, fileList) {
        console.log(err, file, fileList, 'error');
      },
      async handleSuccess(res, file, fileList) {
        console.log(res);
        console.log(file);
        console.log(fileList);
      },
      handleRemove(file, fileList) {
        console.log(this.formData.data.attachmentUrls);
        console.log(file, fileList);
      },
    },
  };
</script>
