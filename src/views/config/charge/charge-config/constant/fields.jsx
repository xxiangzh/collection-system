export const RULES = {};

export const FIELD_LIST = [
  {
    label: '租户名称',
    value: 'sendTime',
    type: 'select',
    list: 'tenementList',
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
    label: '收费渠道',
    value: 'smsTemplateText',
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
    label: '资金管理方式',
    value: 'pushType',
    type: 'select',
    list: 'fundManageList',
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
    label: '支付机构',
    value: 'isIncludeZeroCustomer',
    type: 'select',
    list: 'payingAgencyList',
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
    label: '托收主商户号',
    value: 'pushRangeType',
    type: 'input',
  },
];

export const BTN_LIST = [
  { label: '保存', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];
