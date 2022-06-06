<template>
  <search-layout :data="fieldAllList" @getFormFields="(data) => (formData.fieldList = data)">
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeList"
      :btnList="formData.btnList"
      @handleEvent="handleEvent"
      inline
      label-width="80px"
    >
    </elm-form>
  </search-layout>
</template>

<script>
  import { mapActions } from 'vuex';
  // import dayjs from 'dayjs';
  import SearchLayout from '@/components/SearchLayout/index.vue';
  import { useProjectList } from '@/hooks/event/useProject';
  import { FIELD_LIST } from '@/components/SearchFormPrefix/searchFields';

  export default {
    name: 'SearchForm',
    components: {
      SearchLayout,
    },
    data() {
      return {
        fieldAllList: [],
        listTypeList: {
          cityList: [],
          projectList: [],
        },
        formData: {
          ref: null,
          data: {
            cityCode: '',
            projectId: '',
            receivableMonth: '',
          },
          rules: {},
          btnList: [
            // { label: '查询', type: 'primary', event: 'search' },
            // { label: '重置', type: 'default', event: 'reset' },
          ],
          fieldList: [],
        },
      };
    },
    created() {
      // this.formData.data.receivableMonth = dayjs().format('YYYY-MM');
      this.fieldAllList = [
        ...FIELD_LIST,
        {
          label: '应收月份',
          value: 'receivableMonth',
          type: 'date',
          event: 'receivableMonth',
          el: {
            clearable: true,
            type: 'month',
            'value-format': 'yyyy-MM',
          },
        },
        {
          type: 'button',
          className: 'form-item--btns',
        },
      ];
      this.init();
    },

    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        // 项目列表
        const { projectId, projectList } = await useProjectList(this.formData.data);
        this.listTypeList.projectList = projectList;
        this.formData.data.projectId = projectId;

        // 城市列表
        this.listTypeList.cityList = await this.getSelectData({
          apiName: 'listCitiesByCurrentEmployee',
          alias: { label: 'text', value: 'code' },
        });
      },
      async handleEvent(ev) {
        switch (ev) {
          case 'cityList':
            const { projectId, projectList } = await useProjectList(this.formData.data);
            this.listTypeList.projectList = projectList;
            this.formData.data.projectId = projectId;
            break;
          default:
            break;
        }
        this.$emit('check', this.formData.data);
      },
    },
  };
</script>
