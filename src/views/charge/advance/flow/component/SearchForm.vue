<template>
  <search-form-prefix :field-list="formData.fieldList" :list-type-info="listTypeInfo" :data="formData.data" @init="init" />
</template>

<script>
  // import { useDictionary } from '@/hooks/data/useDictsData.js';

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
              label: '付款方式',
              value: 'advanceType',
              type: 'select',
              hidden: true,
              list: '',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
                filterable: true,
              },
            },
          ],
        },
      };
    },
  };
</script>
