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
  {
    label: '收费项',
    value: 'productName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '异常原因',
    value: 'amount',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '处理方式',
    value: 'shareRuleId',
    type: 'select',
    list: 'shareRuleList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      disabled: false,
    },
  },
  {
    label: '备注说明',
    value: 'description',
    type: 'input',
    el: {
      disabled: false,
      type: 'textarea',
      rows: 3,
      'show-word-limit': false,
      maxlength: '200',
    },
  },
  //   {
  //     type: 'button',
  //     className: 'form-item--btns',
  //   },
];
export const BTN_LIST = [
  { label: '提 交', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];
