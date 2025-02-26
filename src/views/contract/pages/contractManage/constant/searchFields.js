export const FIELD_LIST = [
  {
    label: '乙方',
    value: 'renterName',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '关键字',
    value: 'keyWord',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  // {
  //   label: '合同状态',
  //   value: 'contractStatus',
  //   type: 'select',
  //   list: 'contractStatusList',
  //   hidden: true,
  //   defaultProps: {
  //     label: 'label',
  //     value: 'value',
  //   },
  // },
  {
    label: '签订日期',
    value: 'agreeDate',
    type: 'date',
    event: 'agreeDate',
    hidden: true,
    el: {
      type: 'daterange',
      clearable: true,
      valueFormat: 'yyyy-MM-dd HH:mm:ss',
    },
  },
];
