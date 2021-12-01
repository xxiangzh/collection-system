export const RULES = {};

export const FIELD_LIST = [
  {
    label: '物业项目：',
    value: 'projectName',
    type: 'slot',
    // className: 'form-col-start-1',
    // el: {
    //   clearable: true,
    // },
  },
  {
    label: '账单缴费：',
    value: 'billCode',
    type: 'slot',
    className: 'form-col-start-1',
    el: {
      clearable: true,
    },
  },
  {
    label: '月卡缴费：',
    value: 'parkMonthCardCode',
    type: 'slot',
    className: 'form-col-start-1',
    el: {
      clearable: true,
    },
  },
  {
    label: '临停缴费：',
    value: 'parkTempCode',
    type: 'slot',
    className: 'form-col-start-1',
    el: {
      clearable: true,
    },
  },
  {
    label: '产权车位缴费：',
    value: 'exclusiveLotCode',
    type: 'slot',
    className: 'form-col-start-1',
    el: {
      clearable: true,
    },
  },
  {
    label: '业主抄表：',
    value: 'meterReadingCode',
    type: 'slot',
    className: 'form-col-start-1',
    el: {
      clearable: true,
    },
  },
  {
    label: '状态：',
    value: 'isEnabled',
    type: 'slot',
    className: 'form-col-start-1',
    el: {
      clearable: true,
    },
  },
  // {
  //   type: 'button',
  //   className: 'form-item--btns',
  // },
];

export const BTN_LIST = [
  { label: '确 定', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];
