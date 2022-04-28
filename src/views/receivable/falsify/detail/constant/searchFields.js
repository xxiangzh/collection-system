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
    label: '状态',
    value: 'penalStatus',
    type: 'select',
    list: 'penalStatusList',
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
    label: '客户名称',
    value: 'customerName',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  // {
  //   type: 'button',
  //   className: 'form-item--btns',
  // },
];
