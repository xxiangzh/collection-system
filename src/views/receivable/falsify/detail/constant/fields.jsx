const deductionAmount = (rule, value, callback) => {
  if (value <= 0) {
    return callback(new Error('计费单价必须大于0'));
  }
  callback();
};
export const RULES = {
  deductionAmount: [{ validator: deductionAmount, trigger: 'blur' }],
};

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
    label: '收费对象',
    value: 'chargeObjectName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  // {
  //   label: '违约明细单号',
  //   value: 'penalSourceNo',
  //   type: 'input',
  //   el: {
  //     disabled: true,
  //   },
  // },
  {
    label: '违约时段',
    value: 'penalPeriod',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '违约天数',
    value: 'penalDayNumber',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '违约金额',
    value: 'penalAmount',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '减免金额',
    value: 'deductionAmount',
    type: 'inputNumber',
    event: 'deductionAmount',
    required: true,
    el: {
      controls: false,
      precision: 2,
      placeholder: '请输入减免金额',
    },
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
];
export const BTN_LIST = [
  { label: '提 交', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];
