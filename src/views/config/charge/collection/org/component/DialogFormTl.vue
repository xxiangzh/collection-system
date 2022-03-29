<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="450px"
  >
    <div class="link-dialog">
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :btnList="formData.btnList"
        label-width="110px"
        @handleClick="handleClick"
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
    </div>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import { FIELD_TL_LIST, BTN_LIST } from '../constant/fields.jsx';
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
          collectionTime: '',
          collectionOrg: 'COMMON_UNION',
          isEnabled: false,
        },
        formData: {
          ref: null,
          rules: {},
          btnList: BTN_LIST,
          fieldList: FIELD_TL_LIST,
        },
        rsaPubUrl: [],
        rsaPfxUrl: [],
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
