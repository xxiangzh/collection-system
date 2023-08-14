<template>
  <search-form-prefix
    :labelWidth="'auto'"
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    :resetSearchFields="true"
    :initProjectList="false"
    :initSearch="false"
  />
</template>

<script>
  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {},
        formData: {
          data: {
            name: '',
          },
          fieldList: [
            {
              label: '名称',
              value: 'name',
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
