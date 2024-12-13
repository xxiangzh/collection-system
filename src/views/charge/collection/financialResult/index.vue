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
        <template v-slot:form-file>
          <el-upload action="#" :http-request="handleFileSuccess" :limit="1" :style="{ width: '200px' }">
            <el-button size="small">选取文件</el-button>
          </el-upload>
        </template>
        <template v-slot:form-button>
          <el-button type="primary" @click="handleClick('save')" v-permission="'CONFIRM'" v-preventReClick> 确定 </el-button>
        </template>
      </elm-form>
    </div>
  </div>
</template>

<script lang="jsx">
  import dayjs from 'dayjs';
  import { mapActions } from 'vuex';
  import { useProjectList } from '@/hooks/event/useProject';
  import { RULES, FIELD_LIST } from './constant/fields.jsx';
  import { financialCallback } from './service/interactors';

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
          cityCode: '',
          projectId: '',
          bank: '',
          month: dayjs(new Date()).format('YYYY-MM'),
          file: null,
        },
        formData: {
          ref: null,
          rules: RULES,
          btnList: [],
          fieldList: FIELD_LIST,
        },
      };
    },
    created() {
      this.init();
    },
    methods: {
      ...mapActions('upload', ['upload']),
      ...mapActions('selects', ['getSelectData']),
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
      async handleChange(evName) {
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
      handleFileSuccess({ file }) {
        this.form.file = file;
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                await financialCallback(this.form);
              }
            });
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
    background: #fff !important;
    height: calc(100vh - 170px);
    position: relative;
    &-form {
      padding: 40px;
    }
  }
</style>
