<template>
  <search-layout :data="fieldAllList" @getFormFields="(data) => (formData.fieldList = data)">
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      :btnList="formData.btnList"
      @handleEvent="handleEvent"
      @handleClick="handleClick"
      inline
      label-width="90px"
    >
      <template v-slot:form-cityCode>
        <elm-cascader ref="cascader" :level="2" @change="handleChange" :style="{ width: '240px' }" placeholder="请选择城市" />
      </template>
    </elm-form>
  </search-layout>
</template>

<script>
  import { mapActions } from 'vuex';
  import SearchLayout from '@/components/SearchLayout/index.vue';
  import ElmCascader from '@/components/ElmCascader/index.vue';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { useProject, useProjectList } from '@/hooks/event/useProject';
  import { useSearch, resetSearch } from '@/hooks/event/useSearch';
  import { FIELD_LIST } from '../constant/searchFields';

  export default {
    name: 'SearchForm',
    components: {
      SearchLayout,
      ElmCascader,
    },
    data() {
      return {
        fieldAllList: FIELD_LIST,
        listTypeInfo: {
          companyList: [],
          cityList: [],
          projectManageList: [],
          linkObjectList: [],
          projectList: [],
        },
        formData: {
          ref: null,
          data: {
            companyId: '',
            cityCode: '',
            masterOrganizationId: '',
            chargeObjectNameNo: '',
            chargeObjectType: '',
            customerName: '',
            projectId: '',
          },
          rules: {},
          btnList: [
            { label: '查询', type: 'primary', event: 'search' },
            { label: '重置', type: 'default', event: 'reset' },
          ],
          fieldList: [],
        },
      };
    },
    created() {
      this.getSelect();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async getSelect() {
        const { projectId, projectList } = await useProjectList(this.formData.data);
        this.listTypeInfo.projectList = projectList;
        this.formData.data.projectId = projectId;
        await useSearch(this.formData.data);
        this.listTypeInfo.companyList = await this.getSelectData({ apiName: 'companyList' });
        this.listTypeInfo.projectManageList = await this.getSelectData({ apiName: 'projectManageList' });
        // TODO: 关联对象数据字段只要规划房间/专有产权车位数据
        const chargeObjectList = await useDictionary('SPTPE');
        this.listTypeInfo.linkObjectList = {
          PLANHOUSE: chargeObjectList.PLANHOUSE,
          EXCLUSIVELOT: chargeObjectList.EXCLUSIVELOT,
        };
      },
      handleChange(val) {
        this.formData.data.cityCode = val.cityCode;
        this.handleEvent('cityList');
      },
      async handleEvent(ev) {
        switch (ev) {
          case 'companyList':
          case 'cityList':
          case 'projectManageList':
            const { projectId, projectList } = await useProjectList(this.formData.data);
            this.listTypeInfo.projectList = projectList;
            this.formData.data.projectId = projectId;
            break;
          default:
            break;
        }
      },
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            useSearch(this.formData.data);
            useProject('set', this.formData.data.projectId);
            break;
          case 'reset':
            await this.formData.ref.resetFields();
            this.$refs.cascader.cascaderVal = ''; // 手动清空城市列表选择框
            this.handleChange({ cityCode: '' }); // 清空后重新获取projectId
            // Object.assign(this.$data.formData.data, this.$options.data.call(this).formData.data);
            resetSearch(this.formData.data);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
