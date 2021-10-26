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
      disabled: true,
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
      disabled: true,
      clearable: true,
    },
  },
  {
    label: '适用范围',
    value: 'isIncludeZeroCustomer',
    type: 'select',
    list: 'wxConfigRangeList',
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
    label: '物业项目',
    value: 'isIncludeZeroCustomer',
    type: 'select',
    list: 'projectList',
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
    label: '公众号APPID',
    value: 'isIncludeCurPeriod',
    type: 'input',
    required: true,
  },
  {
    label: '公众号密匙',
    value: 'pushRangeType',
    type: 'input',
    required: true,
  },
];

export const BTN_LIST = [
  { label: '保存', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];

export const FIELD_DETAIL_LIST = [
  {
    label: '物业项目',
    value: 'sendTime',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '楼栋房间号',
    value: 'receivableObjectNameNo',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '客户名称',
    value: 'receivableObjectNameNo',
    type: 'input',
    el: {
      disabled: true,
    },
  },
];
