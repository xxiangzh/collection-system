export const RULES = {};

export const FIELD_LIST = [
  {
    label: '收费类型',
    value: 'chargeBusinessTypesArr',
    type: 'select',
    list: 'chargeBusinessTypeList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      multiple: true,
    },
  },
  {
    label: '支付机构',
    value: 'payChannel',
    type: 'select',
    list: 'payingChannelList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      disabled: false,
    },
  },
  {
    label: '资金管理方式',
    value: 'shareMoneyMethod',
    type: 'select',
    list: 'fundManageList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
  },
  {
    label: '账户名称',
    value: 'accountName',
    type: 'input',
    required: true,
  },
  {
    label: '账户号',
    value: 'accountNo',
    type: 'input',
    required: true,
    show: false,
  },
  {
    label: 'APPID',
    value: 'userName',
    type: 'input',
    required: true,
    show: false,
  },
  {
    label: '密钥',
    value: 'password',
    type: 'input',
    required: true,
    show: false,
  },
  {
    label: '商户编号',
    value: 'merchantNo',
    type: 'input',
    required: true,
    show: false,
  },
  {
    label: '状态',
    value: 'isEnabled',
    type: 'radio',
    required: true,
    list: 'orList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
  },
];

export const BTN_LIST = [
  { label: '保存', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];
