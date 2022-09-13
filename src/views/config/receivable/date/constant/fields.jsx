const l = {};
for (let i = 1; i <= 15; i++) {
  l[i] = {
    label: `${i}日`,
    value: `${i}`,
  };
}
export const generateDateList = l;

export const RULES = {};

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
    label: '应收生成周期',
    value: 'period',
    type: 'select',
    list: 'periodList',
    required: true,
    event: 'priodChange',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
  },
  {
    label: '应收生成月度',
    value: 'generateMonth',
    type: 'select',
    list: 'generateMonthList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
  },
  {
    label: '生成应收日期',
    value: 'generateDate',
    type: 'select',
    list: 'generateDateList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
  },
  {
    label: '按月生成日期',
    value: 'meterGenerateDate',
    type: 'slot',
    required: true,
  },
  // {
  //   label: '',
  //   required: true,
  //   value: 'generateTime',
  //   type: 'slot',
  // },
  {
    label: '通知单推送日期',
    value: 'paymentNoticeDate',
    type: 'select',
    list: 'dateList',
    required: true,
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
  { label: '保 存', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];
