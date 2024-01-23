<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    :projectMultiKey="'projectIds'"
  />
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
              label: '应收月份',
              value: 'receivableMonth',
              type: 'date',
              el: {
                clearable: true,
                filterable: true,
                type: 'month',
                valueFormat: 'yyyy-MM',
              },
            },
          ],
        },
      };
    },
  };
</script>
