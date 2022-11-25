<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogData.show"
    width="450px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="dialogData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      label-width="120px"
      @handleClick="handleClick"
      @handleEvent="handleEvent"
    >
      <template v-slot:form-attachmentUrl>
        <UploadFile
          :limit="1"
          :accept="'.png'"
          :acceptList="['image/png']"
          :acceptListMessage="'附件只允许.png格式'"
          :maxSize="800 / 1024"
          :fileList="formData.data.fileList"
          @getFileList="
            (val) => {
              $set(formData.data, 'fileList', val);
              $set(formData.data, 'attachmentUrl', val[0] ? val[0].url : '');
              $set(formData.data, 'attachmentName', val[0] ? val[0].name : '');
              formData.ref.validate('attachmentUrl');
            }
          "
        >
          <el-button size="small">选择文件</el-button>
        </UploadFile>
        <div style="color: #9da1aa; font-size: 14px">请选择png格式图片，200kb以内。</div>
      </template>
    </elm-form>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { useProjectList } from '@/hooks/event/useProject';
  import { deepClone } from '@/utils/util';
  import UploadFile from '@/components/UploadFile/index.vue';
  import { RULES, BTN_LIST } from '../constant/fields';

  export default {
    name: 'DialogForm',
    props: ['dialogData'],
    components: {
      UploadFile,
    },
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {
          cityList: [],
          projectList: [],
        },
        fileList: [],
        formData: {
          ref: null,
          data: {},
          rules: RULES,
          btnList: BTN_LIST,
        },
      };
    },
    watch: {
      'dialogData.show': {
        async handler(val) {
          if (val) {
            this.$nextTick(() => this.formData.ref.clearValidate());
            // warning: 默认所有项目，以防切换了城市项目但**没有点击查询**，此时打开旧数据就会出现项目id匹配不上的情况
            const { projectList } = await useProjectList({});
            this.listTypeInfo.projectList = projectList;
            this.listTypeInfo.cityList = await this.getSelectData({
              apiName: 'listCitiesByCurrentEmployee',
              alias: { label: 'text', value: 'code' },
            });
            this.formData.data = deepClone(this.dialogData.data);
            this.$set(
              this.formData.data,
              'fileList',
              this.formData.data.attachmentUrl
                ? [{ url: this.formData.data.attachmentUrl, name: this.formData.data.attachmentName }]
                : []
            );
          }
        },
      },
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                delete this.formData.data.fileList;
                this.$emit('action', 'save', this.formData.data);
              }
            });
            break;
          case 'cancel':
            this.formData.ref.resetFields();
            this.$set(this.formData, 'data', {});
            this.$set(this.dialogData, 'show', false);
            break;
          default:
            break;
        }
      },
      async handleEvent(ev, val) {
        switch (ev) {
          case 'cityList':
            this.$set(this.formData.data, 'projectId', '');
            const { projectList } = await useProjectList({ cityCodes: val });
            this.listTypeInfo.projectList = projectList;
            break;
          default:
            break;
        }
      },
    },
  };
</script>
