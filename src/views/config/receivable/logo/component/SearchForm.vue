<template>
  <search-form-prefix :field-list="formData.fieldList" :list-type-info="listTypeInfo" :data="formData.data" :initProjectId="true">
  </search-form-prefix>
</template>

<script>
  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {},
        formData: {
          ref: null,
          data: {},
          fieldList: [],
        },
      };
    },
  };
</script>
