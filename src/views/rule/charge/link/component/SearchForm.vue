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
    />
  </search-layout>
</template>

<script>
  import { mapActions } from 'vuex';
  import SearchLayout from '@/components/SearchLayout/index.vue';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { useProject, useProjectList } from '@/hooks/event/useProject';
  import { useSearch } from '@/hooks/event/useSearch';
  import { FIELD_LIST } from '../constant/searchFields';

  export default {
    name: 'SearchForm',
    components: {
      SearchLayout,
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
        useSearch(this.formData.data);
        this.listTypeInfo.companyList = await this.getSelectData({ apiName: 'companyList' });
        this.listTypeInfo.cityList = await this.getSelectData({ apiName: 'cityList' });
        this.listTypeInfo.projectManageList = await this.getSelectData({ apiName: 'projectManageList' });
        this.listTypeInfo.linkObjectList = await useDictionary('SPTPE');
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
            console.log(this.formData.data);
            useSearch(this.formData.data);
            useProject(this.formData.data.projectId);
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
