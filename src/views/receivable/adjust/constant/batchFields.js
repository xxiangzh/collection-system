export const RULES = {};

const validateRules = (rule, value, callback) => {
  if (value < 0) {
    callback(new Error('输入值不能小于0'));
  } else {
    callback();
  }
};
export const FORM_TWO_RULES = {
  adjustType: [{ required: true, message: '请选择调整方案', trigger: 'change' }],
  increase: [{ required: true, message: '请选择调整范围', trigger: 'change' }],
  description: [{ max: 100, message: '长度不可超过100字符', trigger: 'blur' }],
  adjustAmount: [
    { required: true, message: '请输入调整金额', trigger: 'blur' },
    { validator: validateRules, trigger: 'blur' },
  ],
  adjustRatio: [
    { required: true, message: '请输入调整比例', trigger: 'blur' },
    { validator: validateRules, trigger: 'blur' },
  ],
};

export const FIELD_LIST = [
  {
    label: '物业项目',
    value: 'projectName',
    type: 'input',
    event: 'projectId',
    el: {
      clearable: true,
      disabled: true,
    },
  },
  // {
  //   label: '楼栋单元',
  //   value: 'buildingId',
  //   type: 'select',
  //   list: 'buildingsList',
  //   defaultProps: {
  //     label: 'label',
  //     value: 'value',
  //   },
  //   el: {
  //     clearable: true,
  //   },
  // },
  // {
  //   label: '房间号',
  //   value: 'roomNo',
  //   type: 'input',
  //   el: {
  //     clearable: true,
  //   },
  // },
  {
    label: '收费对象',
    value: 'chargeObjectName',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '收费项',
    value: 'productId',
    type: 'select',
    list: 'feeList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
];

export const COLUMNS = [
  {
    label: '物业项目名称',
    prop: 'projectName',
    showOverflowTooltip: true,
  },
  {
    label: '收费对象',
    prop: 'ownerName',
    showOverflowTooltip: true,
  },
  {
    label: '客户名称',
    prop: 'customerName',
    showOverflowTooltip: true,
  },
  {
    label: '应收月份',
    prop: 'receivableMonth',
    showOverflowTooltip: true,
  },
  {
    label: '收费项',
    prop: 'productName',
    showOverflowTooltip: true,
  },
  // {
  //   label: '应收金额',
  //   prop: 'amount',
  //   showOverflowTooltip: true,
  // },
  {
    label: '调整前应收金额',
    prop: 'receivableAmountBefore',
    showOverflowTooltip: true,
    minWidth: 140,
  },
  {
    label: '调整金额',
    prop: 'adjustAmount',
    showOverflowTooltip: true,
    minWidth: 140,
  },
  {
    label: '调整后应收金额',
    prop: 'receivableAmountAfter',
    showOverflowTooltip: true,
    minWidth: 140,
  },
  // {
  //   label: '调整金额',
  //   prop: 'adjustAmount',
  //   showOverflowTooltip: true,
  // },
];
