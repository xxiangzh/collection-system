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
    el: {
      disabled: true,
    },
  },
  {
    label: '生成应收时间',
    value: 'generateDate',
    type: 'select',
    list: 'generateDateList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      placeholder: '请选择日期',
    },
  },
  // {
  //   label: '',
  //   required: true,
  //   value: 'generateTime',
  //   type: 'slot',
  // },
  {
    label: '缴费通知单推送日',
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
    label: '不计违约金天数',
    value: 'penalExemptionDayNum',
    type: 'slot',
    required: true,
    // el: {},
  },
  {
    label: '违约金结算周期',
    value: 'penalSettlePeriodType',
    type: 'select',
    list: 'penalList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
  },
  {
    label: '应收生成周期',
    value: 'period',
    type: 'select',
    list: 'periodList',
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
