<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="450px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      label-width="122px"
      :list-type-info="listTypeInfo"
      @handleClick="handleClick"
      @handleEvent="handleEvent"
    >
      <template v-slot:form-rsaPubUrl>
        <UploadFile
          :limit="1"
          accept=""
          :acceptList="[]"
          :fileList="rsaPubUrl"
          @getFileList="
            (val) => {
              $set(form, 'rsaPubUrl', val[0].url);
            }
          "
        >
          <el-button size="small" type="primary">点击上传</el-button>
        </UploadFile>
      </template>
      <template v-slot:form-rsaPfxUrl>
        <UploadFile
          :limit="1"
          accept=""
          :acceptList="[]"
          :fileList="rsaPfxUrl"
          @getFileList="
            (val) => {
              $set(form, 'rsaPfxUrl', val[0].url);
            }
          "
        >
          <el-button size="small" type="primary">点击上传</el-button>
        </UploadFile>
      </template>
    </elm-form>
    <span slot="footer">
      <el-button type="primary" @click="handleClick('save')">确定</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import { FIELD_TL_LIST } from '../constant/fields.jsx';
  import { DATE, OR } from '@/enums/commonEnum';
  import UploadFile from '@/components/UploadFile/index.vue';

  export default {
    name: 'DialogForm',
    components: {
      UploadFile,
    },
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        form: {
          projectId: '',
          projectName: '',
          shopperNo: '',
          shopperName: '',
          shopperAccount: '',
          shopperPassword: '',
          rsaPfxPass: '',
          rsaPubUrl: '',
          rsaPfxUrl: '',
          collectionDate: '',
          collectionOrg: 'COMMON_UNION',
          isEnabled: false,
          collectionTime: null,
        },
        formData: {
          ref: null,
          rules: {},
          fieldList: FIELD_TL_LIST,
        },
        rsaPubUrl: [],
        rsaPfxUrl: [],
        listTypeInfo: {
          collectionDateList: DATE,
          orList: OR,
        },
      };
    },
    computed: {
      dialogTitle() {
        return '通联';
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
        projectId: useProject().projectId,
        projectName: useProject().projectName,
        collectionDateArr: [this.updateRow.collectionDate, this.updateRow.collectionDate2, this.updateRow.collectionDate3].filter(
          (i) => i
        ),
      };
      let arr = this.form.rsaPubUrl.split('/');
      this.rsaPubUrl = this.form.rsaPubUrl ? [{ name: arr[arr.length - 1], url: this.form.rsaPubUrl }] : [];
      arr = this.form.rsaPfxUrl.split('/');
      this.rsaPfxUrl = this.form.rsaPfxUrl ? [{ name: arr[arr.length - 1], url: this.form.rsaPfxUrl }] : [];
    },
    methods: {
      ...mapActions('upload', ['upload']),
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('saves', {
        handleSave: 'saveData',
      }),
      handleEvent(ev) {
        switch (ev) {
          case 'collectionDateArr':
            const [collectionDate = '', collectionDate2 = '', collectionDate3 = ''] = this.form.collectionDateArr;
            this.form = {
              ...this.form,
              collectionDate,
              collectionDate2,
              collectionDate3,
            };
            break;
          default:
            break;
        }
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            console.log(this.form, 'this.form');
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                await this.handleSave({
                  params: {
                    ...this.form,
                  },
                  text: this.updateRow.id ? '修改成功' : '新建成功',
                });
                this.$emit('input', false);
              }
            });
            break;
          case 'cancel':
            this.formData.ref.resetFields();
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
