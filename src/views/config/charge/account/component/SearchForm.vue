<template>
  <search-layout :data="formData.fieldList" @getFormFields="(data) => (formData.fieldList = data)">
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      :btnList="formData.btnList"
      @handleClick="handleClick"
      inline
      label-width="90px"
    >
    </elm-form>
  </search-layout>
</template>

<script>
  import SearchLayout from '@/components/SearchLayout/index.vue';
  import { useSearch } from '@/hooks/event/useSearch';

  export default {
    name: 'SearchForm',
    components: {
      SearchLayout,
    },
    data() {
      return {
        listTypeInfo: {},
        formData: {
          ref: null,
          data: {
            accountName: '',
          },
          rules: {},
          btnList: [{ label: '查询', type: 'primary', event: 'search' }],
          fieldList: [
            {
              label: '账户名称',
              value: 'accountName',
              type: 'input',
              el: {
                clearable: true,
              },
            },
          ],
        },
      };
    },
    created() {
      useSearch(this.formData.data);
    },
    methods: {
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
