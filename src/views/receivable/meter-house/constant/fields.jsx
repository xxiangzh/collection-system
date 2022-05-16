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
    label: '楼栋单元',
    value: 'buildUnitName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '房号',
    value: 'roomNo',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '收费项',
    value: 'productName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '上期读数',
    value: 'priorPeriodReading',
    type: 'inputNumber',
    event: 'priorPeriodReading',
    required: true,
    el: {
      precision: 2,
      min: 0,
      controls: false,
      placeholder: '请输入上期读数',
      disabled: true,
    },
  },
  {
    label: '本期读数',
    value: 'currentPeriodReading',
    type: 'inputNumber',
    event: 'currentPeriodReading',
    required: true,
    el: {
      precision: 2,
      min: 0,
      controls: false,
      placeholder: '请输入本期读数',
    },
  },
  {
    label: '金额',
    value: 'amount',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '应收金额',
    value: 'receivableAmount',
    type: 'inputNumber',
    el: {
      precision: 2,
      controls: false,
      min: 0,
      placeholder: '请输入应收金额',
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
