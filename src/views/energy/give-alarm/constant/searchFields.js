export const FIELD_LIST = [
  // {
  //   label: '业务类型',
  //   value: 'meterType',
  //   type: 'select',
  //   list: 'meterTypeList',
  //   hidden: true,
  //   defaultProps: {
  //     label: 'label',
  //     value: 'value',
  //   },
  //   el: {
  //     clearable: false,
  //   },
  // },
  {
    label: '仪表分类',
    value: 'subMeterType',
    type: 'select',
    list: 'subMeterTypeList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '仪表号',
    value: 'meterNo',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '仪表位置',
    value: 'location',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  // {
  //   label: '客户名称',
  //   value: 'customerName',
  //   type: 'input',
  //   hidden: true,
  //   el: {
  //     clearable: true,
  //   },
  // },
  {
    label: '房间号',
    value: 'chargeObjectName',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '楼栋单元',
    value: 'buildingId',
    type: 'select',
    event: 'buildingId',
    list: 'buildingsList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      filterable: true,
      // multiple: true,
      // 'collapse-tags': true,
    },
  },
  {
    label: '抄表时间',
    value: 'createTime',
    type: 'date',
    hidden: true,
    event: 'createTime',
    el: {
      clearable: true,
      type: 'daterange',
      valueFormat: 'yyyy-MM-dd HH:mm:ss',
      'default-time': ['00:00:00', '23:59:59'],
    },
  },
  {
    label: '更新时间',
    value: 'updateTime',
    type: 'date',
    hidden: true,
    event: 'updateTime',
    el: {
      clearable: true,
      type: 'daterange',
      valueFormat: 'yyyy-MM-dd HH:mm:ss',
      'default-time': ['00:00:00', '23:59:59'],
    },
  },
  // {
  //   label: '状态',
  //   value: 'state',
  //   type: 'select',
  //   list: 'stateTypeList',
  //   hidden: true,
  //   defaultProps: {
  //     label: 'label',
  //     value: 'value',
  //   },
  //   el: {
  //     clearable: true,
  //   },
  // },
  // {
  //   label: '收费项',
  //   value: 'productId',
  //   type: 'select',
  //   event: 'productId',
  //   list: 'feeList',
  //   hidden: true,
  //   defaultProps: {
  //     label: 'label',
  //     value: 'value',
  //   },
  //   el: {
  //     filterable: true,
  //   },
  // },
];

export const TOP_FIELD_LIST = [
  {
    label: '应收月份',
    value: 'receivableMonth',
    type: 'date',
    hidden: true,
    el: {
      clearable: true,
      type: 'month',
      'value-format': 'yyyy-MM',
    },
  },
];
