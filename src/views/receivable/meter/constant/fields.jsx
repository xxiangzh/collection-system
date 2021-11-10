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
    value: 'buildingName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '房间号',
    value: 'roomNo',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '收费项',
    value: 'roomNo',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '上期读数',
    value: 'priorPeriod',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '本期读数',
    value: 'currentPeriod',
    type: 'inputNumber',
    required: true,
    el: {
      precision: 2,
      controls: false,
      placeholder: '请输入本期读数',
    },
  },
  {
    label: '金额',
    value: 'priorPeriod',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '应收金额',
    value: 'currentPeriod',
    type: 'inputNumber',
    required: true,
    el: {
      precision: 2,
      controls: false,
      placeholder: '请输入本期读数',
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