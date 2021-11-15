export const FIELD_LIST = [
  {
    label: '租户名称',
    value: 'buildingId',
    type: 'select',
    list: 'tenementList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
];
