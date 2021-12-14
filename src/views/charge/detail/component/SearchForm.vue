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
              label: '收款',
              value: 'closeMonth',
              type: 'date',
              hidden: true,
              el: {
                clearable: true,
                style: { width: '400px' },
                type: 'daterange',
                valueFormat: 'yyyy-MM-dd HH:mm:ss',
                rangeSeparator: '至',
                startPlaceholder: '开始日期',
                endPlaceholder: '结束日期',
              },
            },
            {
              label: '月结月份',
              value: 'closeMonth',
              type: 'date',
              hidden: true,
              el: {
                clearable: true,
                type: 'month',
                valueFormat: 'yyyy-MM',
              },
            },
            {
              label: '审核状态',
              value: 'shareRuleWay',
              type: 'select',
              list: 'shareWayList',
              hidden: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
            },
            {
              label: '关键字',
              value: 'shareRuleWay',
              type: 'input',
              hidden: true,
            },
            {
              label: '付款方式',
              value: 'shareRuleWay',
              type: 'select',
              list: 'shareWayList',
              hidden: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
            },
          ],
        },
      };
    },
  };
</script>
