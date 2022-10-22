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
              label: '调整用户',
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
