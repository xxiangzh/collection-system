<template>
  <div class="collection-operation">
    <div class="collection-operation-form">
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :btnList="formData.btnList"
        :list-type-info="listTypeInfo"
        label-width="130px"
        @handleClick="handleClick"
        @handleEvent="handleChange"
      >
        <template v-slot:form-attachmentUrl>
          <UploadFile :limit="1">
            <el-button size="small">选取文件</el-button>
          </UploadFile>
        </template>
      </elm-form>
    </div>
  </div>
</template>

<script lang="jsx">
  import dayjs from 'dayjs';
  import { mapActions } from 'vuex';
  import { useProjectList } from '@/hooks/event/useProject';
  import { RULES, FIELD_LIST, BTN_LIST } from './constant/fields.jsx';
  import { manual } from './service/interactors';

  export default {
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {
          banksList: [],
          cityList: [],
          projectList: [],
        },
        form: {
          collectionOrg: '',
          cityCode: '',
          projectId: '',
          shopperName: '',
          collectionMonth: dayjs(new Date()).format('YYYY-MM'),
          isCollectPenal: false,
        },
        formData: {
          ref: null,
          rules: RULES,
          btnList: BTN_LIST,
          fieldList: FIELD_LIST,
        },
      };
    },
    created() {
      this.init();
    },
    methods: {
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      ...mapActions('selects', ['getSelectData']),
      async handleChange(evName, value) {
        console.log(value);
        switch (evName) {
          case 'cityList':
            const { projectList } = await useProjectList(this.form);
            this.form.projectId = '';
            this.listTypeInfo.projectList = projectList;
            break;
          default:
            break;
        }
      },
      async init() {
        this.listTypeInfo.banksList = await this.getSelectData({
          apiName: 'bankList',
          alias: { label: 'name', value: 'code' },
          params: { collectionOrg: 'FINANCE_UNION' },
        });
        // 城市列表
        this.listTypeInfo.cityList = await this.getSelectData({
          apiName: 'listCitiesByCurrentEmployee',
          alias: { label: 'text', value: 'code' },
        });
        const { projectList } = await useProjectList(this.form);
        this.listTypeInfo.projectList = projectList;
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                await manual(this.form);
              }
            });
            break;
          case 'cancel':
            this.formData.ref.resetFields();
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  ::v-deep .elm-form {
    .el-form-item {
      margin-bottom: 24px;
      &__content {
        .el-input,
        .el-select,
        .el-textarea,
        .el-cascader {
          width: 300px;
        }
      }
    }
  }
  .collection-operation {
    background: #fff;
    height: calc(100vh - 170px);
    position: relative;
    &-form {
      padding: 40px;
    }
  }
</style>
