<template>
  <search-form-prefix :field-list="formData.fieldList" :list-type-info="listTypeInfo" :data="formData.data" labelWidth="90px" />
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
            receivableObjectNo: '',
            receivableDate: '',
          },
          fieldList: [
            {
              label: '业务对象号',
              value: 'receivableObjectNo',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
              },
            },
            {
              label: '应收月份',
              value: 'receivableDate',
              type: 'date',
              hidden: true,
              el: {
                clearable: true,
                filterable: true,
                type: 'month',
                valueFormat: 'yyyy-MM',
              },
            },
            {
              label: '检验原因',
              value: 'description',
              type: 'input',
              hidden: true,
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
