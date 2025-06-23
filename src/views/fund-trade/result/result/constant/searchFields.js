export const FIELD_LIST = [
  {
    label: '交易日期',
    value: 'tranDate',
    type: 'date',
    hidden: true,
    event: 'tranDate',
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
];

export const SEARCH_FIELD_LIST_RESULT_DETAIL = [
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
    label: '支付单号',
    value: 'serialNo',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '交易流水号',
    value: 'externalTradeNo',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
];
