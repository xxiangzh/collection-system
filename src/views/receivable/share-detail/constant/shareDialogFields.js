export const FIELD_LIST = [
  {
    label: '物业项目',
    value: 'projectId',
    type: 'select',
    list: 'projectList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
    el: {
      clearable: false,
    },
  },
  {
    label: '分摊方案',
    value: 'shareRuleId',
    type: 'select',
    list: 'shareRuleList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '应收月份',
    value: 'receivableDate',
    required: true,
    type: 'slot',
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
];
export const RULES = {};
export const BTN_LIST = [
  { label: '提 交', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];
