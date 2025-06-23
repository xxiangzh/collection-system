export const FIELD_LIST = [
  {
    label: '交易日期',
    value: 'tranTime',
    type: 'date',
    hidden: true,
    event: 'tranTime',
    el: {
      clearable: true,
      type: 'daterange',
      valueFormat: 'yyyy-MM-dd HH:mm:ss',
      'default-time': ['00:00:00', '23:59:59'],
    },
  },
  {
    label: '对账名称',
    value: 'reconName',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '付款方式',
    value: 'payWay',
    type: 'select',
    list: 'payWayList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '对账渠道',
    value: 'reconChannel',
    type: 'select',
    list: 'reconChannelList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '对账结果',
    value: 'reconResult',
    type: 'select',
    list: 'reconResultList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '处理状态',
    value: 'reconState',
    type: 'select',
    list: 'reconStateList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
];
