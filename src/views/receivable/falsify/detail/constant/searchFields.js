export const FIELD_LIST = [
  {
    label: '计费对象',
    value: 'chargeObjectName',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '收费项',
    value: 'productId',
    type: 'select',
    list: 'feeList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  // {
  //   label: '状态',
  //   value: 'penalStatus',
  //   type: 'select',
  //   list: 'penalStatusList',
  //   hidden: true,
  //   defaultProps: {
  //     label: 'label',
  //     value: 'value',
  //   },
  //   el: {
  //     clearable: true,
  //   },
  // },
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
    value: 'receivableMonthStartAndEnd',
    type: 'date',
    hidden: true,
    el: {
      type: 'monthrange',
      'value-format': 'yyyy-MM',
    },
  },
  {
    label: '客户状态',
    value: 'customerStatus',
    type: 'select',
    list: 'customerStatusList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  // {
  //   type: 'button',
  //   className: 'form-item--btns',
  // },
];
