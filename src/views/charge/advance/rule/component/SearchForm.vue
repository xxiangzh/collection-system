<template>
  <search-form-prefix :field-list="formData.fieldList" :data="formData.data" />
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
          fieldList: [
            {
              label: '收费项',
              value: 'chargeObjectName',
              type: 'input',
              el: {
                clearable: true,
                placeholder: '请输入收费项',
              },
            },
          ],
        },
      };
    },
  };
</script>
