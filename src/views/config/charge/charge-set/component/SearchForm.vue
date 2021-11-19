<template>
  <search-layout :data="fieldAllList" @getFormFields="(data) => (formData.fieldList = data)">
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfoList"
      :btnList="formData.btnList"
      @handleEvent="handleEvent"
      @handleClick="handleClick"
      inline
      label-width="80px"
    >
    </elm-form>
  </search-layout>
</template>

<script>
  import { mapActions } from 'vuex';
  import SearchLayout from '@/components/SearchLayout/index.vue';
  import { useProject, useProjectList } from '@/hooks/event/useProject';
  import { useSearch, resetSearch } from '@/hooks/event/useSearch';

  export default {
    name: 'SearchForm',
    components: {
      SearchLayout,
    },
    data() {
      return {
        fieldAllList: [
          {
            label: '所在城市',
            value: 'cityCode',
            type: 'select',
            event: 'cityList',
            list: 'cityList',
            defaultProps: {
              label: 'label',
              value: 'value',
            },
            el: {
              clearable: true,
            },
          },
          {
            label: '物业项目',
            value: 'projectId',
            type: 'select',
            list: 'projectList',
            event: 'projectId',
            defaultProps: {
              label: 'label',
              value: 'value',
            },
            el: {
              filterable: true,
              clearable: true,
            },
          },
          {
            type: 'button',
            className: 'form-item--btns',
          },
        ],
        listTypeInfoList: {
          cityList: [],
          projectList: [],
        },
        formData: {
          ref: null,
          data: {
            cityCode: '',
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
      this.init();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        // 项目列表
        const { projectList } = await useProjectList(this.formData.data);
        this.listTypeInfoList.projectList = projectList;
        // 城市列表
        this.listTypeInfoList.cityList = await this.getSelectData({
          apiName: 'listCitiesByCurrentEmployee',
          alias: { label: 'text', value: 'code' },
        });
      },
      async handleEvent(ev) {
        this.$emit('handleEvent', ev);
        switch (ev) {
          case 'companyList':
          case 'cityList':
          case 'projectManageList':
            const { projectList } = await useProjectList(this.formData.data);
            this.listTypeInfoList.projectList = projectList;
            break;
          default:
            break;
        }
      },
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            // 查询并设置project
            useSearch(this.formData.data);
            useProject('set', this.formData.data.projectId);
            this.$emit('search', this.formData.data);
            break;
          case 'reset':
            // 重置
            await this.formData.ref.resetFields();
            resetSearch(this.formData.data);
            this.$emit('reset', this.formData.data);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
