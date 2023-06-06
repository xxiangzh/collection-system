export const FIELD_LIST = [
  {
    label: '物业项目',
    value: 'projectName',
    type: 'input',
    required: true,
    el: {
      disabled: true,
    },
  },
  {
    label: '起计周期',
    value: 'startPeriodType',
    type: 'select',
    list: 'startPeriodTypeList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
  },
  {
    label: '起计月份',
    value: 'startMonth',
    required: true,
    type: 'slot',
  },
  {
    label: '起计日期',
    value: 'startDate',
    type: 'select',
    list: 'startDateList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
  },
  {
    label: '违约金基数',
    value: 'baseType',
    type: 'select',
    list: 'baseTypeList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
    el: {
      disabled: true,
    },
  },
  {
    label: '违约金结算周期',
    value: 'settleType',
    type: 'select',
    list: 'settleTypeList',
    event: 'settleType',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
  },
  {
    label: '是否减免本月违约金',
    value: 'deductionFlag',
    type: 'slot',
    show: false,
  },
];
