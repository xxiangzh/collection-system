export const FIELD_LIST = [
  {
    label: '划拨/操作时间',
    value: 'transferTime',
    type: 'date',
    event: 'transferTime',
    el: {
      clearable: true,
      type: 'daterange',
      valueFormat: 'yyyy-MM-dd HH:mm:ss',
      'default-time': ['00:00:00', '23:59:59'],
      'start-placeholder': '开始日期',
      'end-placeholder': '结束日期',
    },
  },
  {
    label: '付款时间',
    value: 'paidTime',
    type: 'date',
    event: 'paidTime',
    el: {
      clearable: true,
      type: 'daterange',
      valueFormat: 'yyyy-MM-dd HH:mm:ss',
      'default-time': ['00:00:00', '23:59:59'],
      'start-placeholder': '开始日期',
      'end-placeholder': '结束日期',
    },
  },
  {
    label: '员工姓名',
    value: 'staffName',
    type: 'slot',
    slotName: 'form-staffName',
    hidden: true,
  },
  {
    label: '单据状态',
    value: 'isRevoke',
    type: 'select',
    list: 'revokeStatusList',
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
    label: '关键字',
    value: 'keyWord',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
      placeholder: '请输入房间号或客户姓名',
    },
  },
  {
    label: '分润业务',
    value: 'bizType',
    type: 'select',
    list: 'bizTypeList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    hidden: true,
    el: {
      clearable: true,
    },
    show: false,
  },
  {
    label: '分润方案名称',
    value: 'clearName',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '收款单号',
    value: 'receiptNo',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '场景类型',
    value: 'clearSceneType',
    type: 'select',
    list: 'clearSceneTypeList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    hidden: true,
    el: {
      clearable: true,
    },
  },
];
