export const FIELD_LIST = [
  {
    label: '状态',
    value: 'batchState',
    type: 'select',
    list: 'batchStateList',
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
    label: '对账名称',
    value: 'reconName',
    type: 'input',
    el: {
      clearable: true,
    },
  },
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
];

export const SEARCH_FIELD_LIST_DETAIL = [
  {
    label: '渠道流水号',
    value: 'no',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '商户名称',
    value: 'merchantName',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '商户号',
    value: 'merchantNo',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '终端号',
    value: 'terminalId',
    type: 'input',
    el: {
      clearable: true,
    },
  },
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
    label: '备注',
    value: 'remark',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '交易类型',
    value: 'reconTranType',
    type: 'select',
    list: 'reconTranTypeList',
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
    type: 'button',
    className: 'form-item--btns',
  },
];
