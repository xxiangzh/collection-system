<template>
  <search-form-prefix :field-list="formData.fieldList" :list-type-info="listTypeInfo" :data="formData.data" />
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
              label: '月结月份',
              value: 'closeMonth',
              type: 'date',
              hidden: false,
              el: {
                clearable: true,
                valueFormat: 'yyyy-MM-dd HH:mm:ss',
              },
            },
          ],
        },
      };
    },
  };
</script>
