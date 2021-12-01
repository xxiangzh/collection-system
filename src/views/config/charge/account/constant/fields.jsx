export const RULES = {};

export const FIELD_LIST = [
  {
    label: '支付机构',
    value: 'payChannel',
    type: 'select',
    list: 'payingChannelList',
    required: true,
    // event: 'payChannel',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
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
    label: '支付子通道',
    value: 'paySubChannel',
    type: 'select',
    list: 'paySubChannelList',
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
    show: false,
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
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: 'APPID',
    value: 'userName',
    type: 'input',
    required: true,
    show: false,
    el: {
      clearable: true,
    },
  },
  {
    label: '密钥',
    value: 'password',
    type: 'input',
    show: false,
    required: true,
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
