export const DEDUCTION_LIST = [
  {
    value: 0,
    label: '新增违约金',
  },
  {
    value: 1,
    label: '违约金减免',
  },
];
export const FIELD_LIST = [
  {
    label: '收费对象',
    value: 'roomNo',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '来源单号',
    value: 'receivableId',
    type: 'input',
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
    label: '状态',
    value: 'isDeduction',
    type: 'select',
    list: 'deductionList',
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
