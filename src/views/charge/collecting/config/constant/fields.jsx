export const RULES = {};

export const FIELD_LIST = [
  {
    label: '物业项目',
    value: 'sendTime',
    type: 'input',
    required: true,
    el: {
      disabled: true,
    },
  },
  {
    label: '客户名称',
    value: 'smsTemplateText',
    type: 'input',
    required: true,
    el: {
      disabled: true,
    },
  },
  {
    label: '楼栋单元房间号',
    value: 'pushType',
    type: 'input',
    required: true,
    el: {
      disabled: true,
    },
  },
  {
    label: '收费类别',
    value: 'isIncludeZeroCustomer',
    type: 'input',
    required: true,
    el: {
      disabled: true,
    },
  },
  {
    label: '代扣机构',
    value: 'isIncludeCurPeriod',
    type: 'input',
    required: true,
    el: {
      disabled: true,
    },
  },
  {
    label: '托收账号',
    value: 'pushRangeType',
    type: 'input',
    required: true,
  },
  {
    label: '银行机构',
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
