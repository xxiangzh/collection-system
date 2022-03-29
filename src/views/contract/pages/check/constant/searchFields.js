export const FIELD_LIST = [
  {
    label: '甲方',
    value: 'partaCompanyName',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '合同状态',
    value: 'contractStatus',
    type: 'select',
    list: 'contractStatusList',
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
    label: '乙方',
    value: 'renterName',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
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
  {
    label: '合同编号',
    value: 'contractNo',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
];
