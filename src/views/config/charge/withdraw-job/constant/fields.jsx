export const FIELD_LIST = [
  {
    label: '提现项目',
    value: 'projectId',
    type: 'select',
    event: 'projectId',
    list: 'projectList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
    el: {
      clearable: false,
    },
  },
  {
    label: '支付渠道',
    value: 'payChannelText',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '提现商户',
    value: 'no',
    type: 'select',
    event: 'no',
    list: 'noList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
    el: {
      clearable: false,
    },
  },
  {
    label: '自动提现时间',
    value: 'jobTime',
    type: 'slot',
  },
];
