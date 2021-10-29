export const RULES = {};

export const FIELD_LIST = [
  {
    label: '物业项目',
    value: 'sendTime',
    type: 'select',
    required: true,
    el: {
      disabled: true,
    },
  },
  {
    label: '客户名称',
    value: 'smsTemplateText',
    type: 'select',
    required: true,
    el: {
      disabled: true,
    },
  },
  {
    label: '资金管理方式',
    value: 'pushType',
    type: 'select',
    required: true,
    el: {
      disabled: true,
    },
  },
  {
    label: '支付机构',
    value: 'isIncludeZeroCustomer',
    type: 'select',
    required: true,
    el: {
      disabled: true,
    },
  },
  {
    label: '托收机构',
    value: 'isIncludeCurPeriod',
    type: 'input',
  },
  {
    label: '托收商户号',
    value: 'pushRangeType',
    type: 'input',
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
