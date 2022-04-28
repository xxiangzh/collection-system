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
              label: '计费对象',
              value: 'chargeObjectName',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
                placeholder: '请输入计费对象',
              },
            },
            {
              label: '收款时间',
              value: 'businessTime',
              type: 'date',
              hidden: true,
              el: {
                clearable: true,
                type: 'daterange',
                valueFormat: 'yyyy-MM-dd HH:mm:ss',
              },
            },
            {
              label: '月结月份',
              value: 'yuejieyuefen',
              type: 'date',
              hidden: true,
              el: {
                clearable: true,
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
