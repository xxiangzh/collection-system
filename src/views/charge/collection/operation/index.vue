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
        <template v-slot:form-isCollectPenal>
          <el-radio v-for="(i, index) in listTypeInfo.orList" :key="index" v-model="form.isCollectPenal" :label="i.value"
            >{{ i.label }}
          </el-radio>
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
  import { OR } from '@/enums/commonEnum';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { useProjectList } from '@/hooks/event/useProject';
  import { RULES, FIELD_LIST } from './constant/fields.jsx';
  import { getShopName, manual, financialManual } from './service/interactors';

  export default {
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {
          orList: OR,
          collectionOrgList: [],
          cityList: [],
          projectList: [],
        },
        form: {
          collectionOrg: '',
          cityCode: '',
          projectId: '',
          shopperName: '',
          collectionMonth: dayjs(new Date()).format('YYYY-MM'),
          isCollectPenal: true,
        },
        formData: {
          ref: null,
          rules: RULES,
          btnList: [],
          fieldList: FIELD_LIST,
        },
        disabled: false,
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
      ...mapActions('upload', ['exportFile']),
      async handleChange(evName) {
        switch (evName) {
          case 'cityList':
            const { projectList } = await useProjectList(this.form);
            this.form.projectId = '';
            this.listTypeInfo.projectList = projectList;
            break;
          case 'projectId':
          case 'collectionOrg':
            this.form.shopperName = await getShopName(this.form);
            this.disabled = this.form.shopperName ? false : true;
            break;
          default:
            break;
        }
      },
      async init() {
        this.listTypeInfo.collectionOrgList = await useDictionary('COLORG');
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
                if (this.form.collectionOrg === 'OFFLINE_BANK') {
                  await this.exportFile(this.form);
                  return;
                }
                if (this.disabled)
                  return this.$message({
                    message: '此项目未配置该托收机构！',
                    type: 'warning',
                  });
                this.form.collectionOrg === 'FINANCE_UNION' ? await financialManual(this.form) : await manual(this.form);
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
    background: #fff !important;
    height: calc(100vh - 170px);
    position: relative;
    &-form {
      padding: 40px;
    }
  }
</style>
