<template>
  <search-form-prefix :field-list="formData.fieldList" :list-type-info="listTypeInfo" :data="formData.data" ref="search" />
</template>

<script>
  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {},
        formData: {
          ref: null,
          data: {
            adjustUser: '',
          },
          fieldList: [
            {
              label: '操作人',
              value: 'adjustUser',
              type: 'input',
              el: {
                clearable: true,
              },
            },
          ],
        },
      };
    },
  };
</script>
