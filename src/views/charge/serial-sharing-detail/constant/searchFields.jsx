export const FIELD_LIST = [
  {
    label: '商户编号',
    value: 'sharingNo',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '收费类别',
    value: 'categoryIdList',
    type: 'select',
    list: 'categoryList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    hidden: true,
    el: {
      clearable: true,
      multiple: true,
      'collapse-tags': true,
    },
  },
  {
    label: '分账方式',
    value: 'sharingWay',
    type: 'select',
    list: 'sharingWayList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    hidden: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '业务类型',
    value: 'chargeBusinessType',
    type: 'select',
    list: 'chargeBusinessTypeList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    hidden: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '支付时间',
    value: 'payTime',
    type: 'date',
    event: 'payTime',
    el: {
      clearable: true,
      type: 'daterange',
      valueFormat: 'yyyy-MM-dd HH:mm:ss',
      'default-time': ['00:00:00', '23:59:59'],
      'start-placeholder': '开始日期',
      'end-placeholder': '结束日期',
    },
    hidden: true,
  },
  {
    label: '分账时间',
    value: 'sharingTime',
    type: 'date',
    event: 'sharingTime',
    el: {
      clearable: true,
      type: 'daterange',
      valueFormat: 'yyyy-MM-dd HH:mm:ss',
      'default-time': ['00:00:00', '23:59:59'],
      'start-placeholder': '开始日期',
      'end-placeholder': '结束日期',
    },
    hidden: true,
  },
];
