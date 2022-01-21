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
              label: '异常原因',
              value: '1',
              type: 'select',
              list: 'exceptionList',
              hidden: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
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
              label: '处理状态',
              value: 'handleStatusList',
              type: 'select',
              list: 'feeList',
              hidden: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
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
