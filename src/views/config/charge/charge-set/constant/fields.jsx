export const RULES = {};

export const FIELD_LIST = [
  {
    label: '租户名称',
    value: 'tenantName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '物业项目',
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
    label: '收费渠道',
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
    label: '支付机构',
    value: 'payChannel',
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
    label: '收款账户-银行',
    value: 'isIncludeZeroCustomer',
    type: 'select',
    list: 'accountBankList',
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
    label: '收款账户-微信',
    value: 'isIncludeZeroCustomer',
    type: 'select',
    list: 'accountWxList',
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
    label: '收款账户-支付宝',
    value: 'isIncludeZeroCustomer',
    type: 'select',
    list: 'accountAlipayList',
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
    value: 'shareMoneyMethod',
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
