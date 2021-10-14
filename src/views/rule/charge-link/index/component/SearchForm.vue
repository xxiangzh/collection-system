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
      <template :slot="`form-${alias.cityCodes}`">
        <elm-cascader :level="2" @change="handleCityChange" :style="{ width: '240px' }" placeholder="请选择城市" />
      </template>
    </elm-form>
  </search-layout>
</template>

<script>
  import { mapActions } from 'vuex';
  import projectSearch from '@/hooks/mixins/projectSearch';
  import SearchLayout from '@/components/SearchLayout/index.vue';
  import ElmCascader from '@/components/ElmCascader/index.vue';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { useProject } from '@/hooks/event/useProject';
  import { useSearch } from '@/hooks/event/useSearch';
  import { FIELD_LIST } from '../constant/searchFields';

  export default {
    name: 'SearchForm',
    components: {
      SearchLayout,
      ElmCascader,
    },
    mixins: [projectSearch],
    data() {
      return {
        fieldAllList: FIELD_LIST,
        listTypeInfo: {
          linkObjectList: [],
        },
        formData: {
          ref: null,
          data: {
            chargeObjectNameNo: '',
            chargeObjectType: '',
            customerName: '',
          },
          rules: {},
          btnList: [{ label: '查询', type: 'primary', event: 'search' }],
          fieldList: [],
        },
      };
    },
    created() {
      this.fieldAllList = [...this.projectSearchFields, ...this.fieldAllList];
      this.listTypeInfo = { ...this.projectSearchList, ...this.listTypeInfo };
      this.formData.data = { ...this.formData.data, ...this.projectSearchData };
      this.getSelect();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async getSelect() {
        // TODO: 关联对象数据字段只要规划房间/专有产权车位数据
        const chargeObjectList = await useDictionary('SPTPE');
        this.listTypeInfo.linkObjectList = {
          PLANHOUSE: chargeObjectList.PLANHOUSE,
          EXCLUSIVELOT: chargeObjectList.EXCLUSIVELOT,
        };
      },
      async handleEvent(ev) {
        this.handleSearchChange(ev);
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
