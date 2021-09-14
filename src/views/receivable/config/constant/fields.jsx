export const RULES = {};

export const FIELD_LIST = [
  {
    label: '物业项目',
    value: 'projectName	',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '生成应收日',
    value: 'generateDate',
    type: 'select',
    list: 'dateList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
  },
  {
    label: '生成应收时间',
    value: 'generateTime',
    type: 'input',
  },
  {
    label: '账单日',
    value: 'billDate',
    type: 'select',
    list: 'dateList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
  },
  {
    label: '结算周期',
    value: 'period',
    type: 'select',
    list: 'periodList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
];

export const BTN_LIST = [
  { label: '保存', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];