export const FIELD_LIST = [
  {
    label: '收款事件',
    value: 'receivableDate',
    type: 'date',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '收费项',
    value: 'productId',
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
  {
    label: '月结月份',
    value: 'receivableDate',
    type: 'date',
    hidden: true,
    el: {
      clearable: true,
      type: 'month',
    },
  },
  {
    label: '审核状态',
    value: 'productId',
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
  {
    label: '关键字',
    value: 'receivableId',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
];
