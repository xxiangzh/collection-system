export const FIELD_LIST = [
  {
    label: '物业项目',
    value: 'projectName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '楼栋单元',
    value: 'buildingFloorName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '房间号',
    value: 'chargeObjectName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '客户名称',
    value: 'customerName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '应收月份',
    value: 'receivableMonth',
    type: 'date',
    event: 'receivableMonth',
    required: true,
    el: {
      type: 'month',
      'value-format': 'yyyy-MM',
      clearable: false,
    },
  },
  {
    label: '计费月份',
    value: 'feeMonth',
    type: 'date',
    event: 'feeMonth',
    el: {
      type: 'month',
      'value-format': 'yyyy-MM',
      disabled: true,
    },
  },
  // {
  //   label: '收费项',
  //   value: 'productName',
  //   type: 'input',
  //   el: {
  //     disabled: true,
  //   },
  // },
  {
    type: 'slot',
    value: 'line1',
    className: 'one-line',
  },
  {
    label: '仪表号',
    value: 'meterNo',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '上级仪表号',
    value: 'parentMeterNo',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '仪表分类',
    value: 'meterType',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '仪表位置',
    value: 'location',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '仪表倍率',
    value: 'magnification',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '是否分表',
    value: 'subMeterFlagText',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '上期读数',
    value: 'lastTimeReading',
    type: 'input',
    event: 'lastTimeReading',
    required: true,
    el: {
      clearable: true,
      disabled: true,
    },
  },
  {
    label: '本期读数',
    value: 'currentMonthReading',
    type: 'input',
    event: 'currentMonthReading',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '用量',
    value: 'usage',
    type: 'slot',
    el: {
      disabled: true,
    },
  },
  {
    label: '状态',
    value: 'stateText',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '图片',
    type: 'slot',
    value: 'readingOssUrl',
  },
  {
    type: 'slot',
    value: 'line2',
    className: 'one-line',
  },
  {
    label: '抄表次数',
    value: 'readCount',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '抄表时间',
    value: 'readingTime',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '抄表人',
    value: 'readBy',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '更新时间',
    value: 'updateTime',
    type: 'input',
    el: {
      disabled: true,
    },
  },
];

export const FIELD_LIST_EDIT_READING = [
  {
    label: '物业项目',
    value: 'projectName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '仪表号',
    value: 'meterNo',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '仪表名称',
    value: 'meterName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '仪表位置',
    value: 'location',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '上期读数',
    value: 'lastTimeReading',
    type: 'input',
    event: 'lastTimeReading',
    el: {
      clearable: true,
      disabled: true,
    },
  },
  {
    label: '本期读数',
    value: 'currentMonthReading',
    type: 'input',
    event: 'currentMonthReading',
    el: {
      clearable: true,
      disabled: true,
    },
  },
  {
    label: '修改后读数',
    value: 'editReading',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '用量',
    value: 'usage',
    type: 'slot',
    el: {
      disabled: true,
    },
  },
];
