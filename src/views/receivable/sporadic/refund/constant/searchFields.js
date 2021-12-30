export const FIELD_LIST = [
  {
    label: '收款时间',
    value: 'chargeTime',
    type: 'date',
    hidden: true,
    event: 'chargeTime',
    el: {
      clearable: false,
      style: { width: '400px' },
      type: 'daterange',
      valueFormat: 'yyyy-MM-dd HH:mm:ss',
      'default-time': ['00:00:00', '23:59:59'],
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
    value: 'checkStatus',
    type: 'select',
    list: 'approveList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
  },
];
