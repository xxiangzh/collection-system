<template>
  <search-form-prefix :field-list="formData.fieldList" :list-type-info="listTypeInfo" :data="formData.data" initProjectId />
</template>

<script>
  import SearchFormPrefix from '@/components/SearchFormPrefix/index.vue';

  export default {
    name: 'SearchForm',
    components: {
      SearchFormPrefix,
    },
    data() {
      return {
        listTypeInfo: {},
        formData: {
          ref: null,
          data: {},
          rules: {},
          fieldList: [
            {
              label: '关键字',
              value: 'keyWord',
              type: 'input',
              el: {
                clearable: true,
                placeholder: '请输入业主/房号/手机号',
              },
            },
            {
              label: '创建人',
              value: 'createBy',
              type: 'input',
              el: {
                clearable: true,
              },
            },
          ],
        },
      };
    },
    methods: {},
  };
</script>
