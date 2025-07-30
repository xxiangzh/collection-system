export const RULES = {};

export const FIELD_LIST = [
  {
    label: '所在城市',
    value: 'cityCode',
    type: 'select',
    event: 'cityList',
    list: 'cityList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      filterable: true,
    },
  },
  {
    label: '物业项目',
    value: 'projectId',
    type: 'select',
    list: 'projectList',
    event: 'projectId',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      filterable: true,
    },
  },
  {
    label: '托收银行',
    value: 'bank',
    type: 'select',
    list: 'banksList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
    el: {
      clearable: true,
      filterable: true,
    },
  },
  {
    label: '托收月份',
    value: 'month',
    type: 'date',
    required: true,
    el: {
      valueFormat: 'yyyy-MM',
      type: 'month',
    },
  },
  {
    label: '回盘文件',
    value: 'file',
    type: 'slot',
    required: true,
  },
  {
    label: '',
    value: 'button',
    type: 'slot',
  },
];

export const BTN_LIST = [];
