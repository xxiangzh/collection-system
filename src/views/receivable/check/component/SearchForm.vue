<template>
  <search-form-prefix :field-list="formData.fieldList" :list-type-info="listTypeInfo" :data="formData.data" labelWidth="90px" />
</template>

<script>
  import { useDictionary } from '@/hooks/data/useDictsData.js';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          exceptionList: [],
          statusList: [
            {
              value: '0',
              label: '未处理',
            },
            {
              value: '1',
              label: '已处理',
            },
          ],
        },
        formData: {
          ref: null,
          data: {},
          fieldList: [
            {
              label: '异常原因',
              value: 'errorReasonCode',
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
              value: 'status',
              type: 'select',
              list: 'statusList',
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
              label: '计费对象',
              value: 'chargeObjectNo',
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
    mounted() {
      this.init();
    },
    methods: {
      async init() {
        this.listTypeInfo.exceptionList = await useDictionary('ERRRC');
        console.log(this.listTypeInfo.exceptionList, 'this.listTypeInfo.exceptionList');
      },
    },
  };
</script>
