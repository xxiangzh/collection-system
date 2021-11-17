export const RULES = {};

export const FIELD_LIST = [
  {
    label: '账户类型',
    value: 'chargeChannel',
    type: 'select',
    list: 'channelList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '账户名称',
    value: 'tenantName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '开户行',
    value: 'projectId',
    type: 'select',
    list: 'projectList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      disabled: true,
      clearable: true,
    },
  },
  {
    label: '账户号',
    value: 'tenantName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: 'APPID',
    value: 'tenantName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '密钥',
    value: 'tenantName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '状态',
    value: 'isEnabled',
    type: 'slot',
    required: true,
  },
];

export const BTN_LIST = [
  { label: '保存', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];
