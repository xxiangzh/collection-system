export const RULES = {};

export const FIELD_LIST = [
  {
    label: '发送日期时间',
    value: 'sendTime',
    type: 'date',
    required: true,
  },
  {
    label: '短信模板文本',
    value: 'smsTemplateText',
    type: 'input',
    required: true,
    el: {
      disabled: true,
      type: 'textarea',
    },
  },
  {
    label: '推送类型',
    value: 'pushType',
    type: 'select',
    required: true,
  },
  {
    label: '包含用量为0的客户',
    value: 'isIncludeZeroCustomer',
    type: 'slot',
    required: true,
  },
  {
    label: '包含本月费用违约金',
    value: 'isIncludeCurPeriod',
    type: 'slot',
    el: {
      disabled: true,
    },
    required: true,
  },
  {
    label: '推送范围',
    value: 'pushRangeType',
    type: 'input',
    required: true,
  },
  {
    label: '选择楼栋/房号',
    value: 'pushTargetType',
    type: 'select',
    required: true,
    event: 'pushTargetType',
  },
  {
    label: '',
    value: 'pushTargetList',
    type: 'select',
    required: true,
    el: {},
    show: false,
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
