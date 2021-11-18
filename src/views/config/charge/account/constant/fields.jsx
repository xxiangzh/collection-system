export const RULES = {};

export const FIELD_LIST = [
  {
    label: '账户类型',
    value: 'accountType',
    type: 'select',
    list: 'accountTypeList',
    required: true,
    event: 'accountType',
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
    value: 'accountName',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '开户行',
    value: 'bankCode',
    type: 'select',
    list: 'bankList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '账户号',
    value: 'accountNo',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: 'APPID',
    value: 'userName',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '密钥',
    value: 'password',
    type: 'input',
    el: {
      clearable: true,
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
