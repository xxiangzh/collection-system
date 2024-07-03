<template>
  <search-layout :data="formData.fieldList" @getFormFields="(data) => (formData.fieldList = data)" @handleClick="handleClick">
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      inline
      label-width="initial"
    >
    </elm-form>
  </search-layout>
</template>

<script>
  import SearchLayout from '@/components/SearchLayout/index.vue';
  import { useSearch } from '@/hooks/event/useSearch';
  import { FIELD_LIST } from '../constant/searchFields';

  export default {
    name: 'SearchForm',
    components: {
      SearchLayout,
    },
    props: {
      listTypeInfo: {
        type: Object,
        default: () => ({}),
      },
    },
    data() {
      return {
        curProjectName: '', // 当前物业项目
        formData: {
          ref: null,
          data: {
            categoryId: undefined,
            isEnabled: undefined,
            name: '',
          },
          rules: {},
          // btnList: [
          //   { label: '查询', type: 'primary', event: 'search' },
          //   { label: '重置', type: 'default', event: 'reset' },
          // ],
          fieldList: FIELD_LIST,
        },
      };
    },
    created() {
      this.init();
    },
    computed: {},
    methods: {
      init() {
        useSearch(this.formData.data);
      },
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            useSearch(this.formData.data);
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
