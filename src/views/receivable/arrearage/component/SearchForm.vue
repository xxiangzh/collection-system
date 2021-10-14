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
        <elm-cascader :level="2" @change="handleChange" :style="{ width: '240px' }" placeholder="请选择城市" />
      </template>
    </elm-form>
  </search-layout>
</template>

<script>
  import { mapActions } from 'vuex';
  import SearchLayout from '@/components/SearchLayout/index.vue';
  import ElmCascader from '@/components/ElmCascader/index.vue';
  import { useProject, useProjectList } from '@/hooks/event/useProject';
  import { useSearch } from '@/hooks/event/useSearch';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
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
          projectList: [],
          buildingsList: [],
          sourceList: [],
        },
        formData: {
          ref: null,
          data: {
            projectId: '',
            // buildingId: '',
            // roomNo: '',
            // companyId: '',
            // cityCode: '',
            // masterOrganizationId: '',
            // customerName: '',
            // sourceType: '',
            // ownerName: '',
          },
          rules: {},
          btnList: [{ label: '查询', type: 'primary', event: 'search' }],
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
        useSearch(this.formData.data);
        this.listTypeInfo.companyList = await this.getSelectData({ apiName: 'companyList' });
        // this.listTypeInfo.cityList = await this.getSelectData({ apiName: 'cityList' });
        this.listTypeInfo.projectManageList = await this.getSelectData({ apiName: 'projectManageList' });
        this.getBuildingsList();
        this.listTypeInfo.sourceList = await useDictionary('DUESRC');
      },
      async getBuildingsList() {
        this.listTypeInfo.buildingsList = await this.getSelectData({
          apiName: 'buildingsList',
          params: { projectId: this.formData.data.projectId },
        });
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
          case 'projectId':
            this.getBuildingsList();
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
            useSearch(this.formData.data);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
