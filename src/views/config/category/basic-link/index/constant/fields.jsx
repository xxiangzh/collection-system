export const RULES = {};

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
    label: '计费对象类型',
    value: 'chargeObjectText',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '计费对象',
    value: 'chargeObjectNo',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '收费客户',
    value: 'customerName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
];

export const CATEGORY_CODE_TYPE = {
  // categoryCode: meterType
  '01': 'METTP01',  // 水表
  '02': 'METTP02',  // 电表
}

