const FIELD_LIST = [{ type: 'button', className: 'form-item--btns' }];

export const FIELD_LIST_OWNER = [
  {
    label: '业主名称',
    value: 'customerName',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  ...FIELD_LIST,
];

export const FIELD_LIST_CUSTOMER = [
  {
    label: '客户名称',
    value: 'customerName',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  ...FIELD_LIST,
];
