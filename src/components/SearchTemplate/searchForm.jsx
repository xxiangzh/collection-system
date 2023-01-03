export const DEFAULTLIST = [
  {
    label: '所在城市',
    value: 'cityCode',
    type: 'select',
    list: 'cityList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    event: 'cityChange',
    el: {
      filterable: true,
      clearable: true,
      placeholder: '请选择所在城市',
    },
  },
  {
    label: '物业项目',
    value: 'projectId',
    type: 'select',
    list: 'projectList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      filterable: true,
      clearable: true,
      placeholder: '请选择物业项目',
    },
  },
];
export const BTN_LIST = [
  { label: '查询', type: 'primary', event: 'search' },
  { label: '重置', type: 'default', event: 'reset' },
];
