<template>
  <search-form-prefix :field-list="formData.fieldList" :list-type-info="listTypeInfo" :data="formData.data" />
</template>

<script>
  export default {
    name: 'SearchForm',
    components: {},
    data() {
      return {
        listTypeInfo: {},
        formData: {
          ref: null,
          data: {},
          rules: {},
          btnList: [{ label: '查询', type: 'primary', event: 'search' }],
          fieldList: [
            {
              label: '收费对象',
              value: 'chargeObjectName',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
                placeholder: '请输入收费对象',
              },
            },
            {
              label: '客户名称',
              value: 'customerName',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
              },
            },
            {
              label: '应收月份',
              value: 'receivableMonth',
              type: 'date',
              hidden: true,
              el: {
                clearable: true,
                type: 'month',
                'value-format': 'yyyy-MM',
              },
            },
          ],
        },
      };
    },
    methods: {},
  };
</script>
