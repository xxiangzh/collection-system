const price = (rule, value, callback) => {
  if (value < 0) {
    return callback(new Error('计费单价不能为负数'));
  }
  callback();
};

// const penaltyRatio = (rule, value, callback) => {
//   if (value < 0 || value > 1) {
//     return callback(new Error('请输入0-1'));
//   }
//   callback();
// };

export const RULES = {
  price: [{ validator: price, trigger: 'blur' }],
  // penaltyRatio: [{ validator: penaltyRatio, trigger: 'blur' }],
};

// export const FEERULES = {
//   taxCode: [{ required: true, message: '请输入税收分类编码', trigger: 'blur' }],
//   taxRate: [{ required: true, message: '请输入发票税点', trigger: 'blur' }],
//   unit: [{ required: true, message: '请选择用量单位', trigger: 'change' }],
// };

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
    label: '是否开具发票',
    value: 'isInvoice',
    type: 'slot',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '上级收费类别',
    value: 'categoryName',
    type: 'input',
    required: true,
    el: {
      clearable: true,
      disabled: true,
    },
  },
  {
    label: '税收分类编码',
    value: 'taxCode',
    type: 'select',
    list: 'taxCodeList',
    required: false,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      disabled: true,
    },
  },
  {
    label: '收费项',
    value: 'name',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '一般纳税人税率',
    value: 'taxRate',
    type: 'select',
    list: 'taxRateList',
    required: false,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      disabled: true,
    },
  },
  {
    label: '收费项编码',
    value: 'code',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '小规模税率',
    value: 'smallTaxRate',
    type: 'select',
    list: 'taxRateList',
    required: false,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      disabled: true,
    },
  },
  {
    label: '违约金比例',
    value: 'penaltyRatio',
    type: 'slot',
    required: true,
    // className: 'form-col-start-1',
    el: {
      // placeholder: '请输入违约金比例(输入0-1)',
      // precision: 2,
      // min: 0,
      // controls: false,
      // clearable: true,
    },
  },
  {
    label: '用量单位',
    value: 'unit',
    type: 'select',
    list: 'unitList',
    required: false,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      disabled: true,
    },
  },
  {
    label: '是否允许托收',
    value: 'isCollection',
    type: 'slot',
    className: 'form-col-start-1',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '备注说明',
    value: 'description',
    type: 'textarea',
    className: 'charge-textarea',
    el: {
      type: 'textarea',
      // rows: 40,
      clearable: true,
      maxlength: 250,
      showWordLimit: true,
      autosize: {
        minRows: 10,
      },
    },
  },
  {
    label: '是否允许调整',
    value: 'isAdjust',
    type: 'slot',
    className: 'form-col-start-1',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '无欠费收费项是否展示',
    value: 'isShowSettledBill',
    type: 'slot',
    className: 'form-col-start-1',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '关联仪表',
    value: 'isEnergy',
    type: 'slot',
    required: true,
    className: 'form-col-start-1',
  },
  {
    label: '仪表类型',
    value: 'meterType',
    type: 'select',
    list: 'meterTypeList',
    required: true,
    className: 'form-col-start-1',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '预警用量',
    value: 'costWarnThreshold',
    type: 'slot',
    show: false,
    className: 'form-col-start-1',
    required: true,
  },
  {
    label: '收费计算方式',
    value: 'feeRuleId',
    type: 'select',
    list: 'feesRulesList',
    className: 'form-col-start-1',
    event: 'feeRule',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '数据来源',
    value: 'fromProductId',
    type: 'select',
    list: 'fromProductList',
    className: 'form-col-start-1',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    show: false,
    required: true,
  },
  {
    label: '是否阶梯单价',
    value: 'isLadderPrice',
    type: 'slot',
    className: 'form-col-start-1',
    show: false,
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '计费单价',
    value: 'price',
    type: 'inputNumber',
    className: 'form-col-start-1',
    event: 'price',
    required: true,
    show: true,
    el: {
      clearable: true,
      controls: false,
      placeholder: '请输入计费单价',
    },
  },
  {
    label: '单价自动调整',
    value: 'priceAutoAdjust',
    type: 'slot',
    slotType: 'input',
    className: 'form-col-start-1',
    show: false,
    el: {
      placeholder: '请输入调整单价',
      'v-inputLimit': { limit: 5, type: '+', min: 0 },
      append: '* 楼层',
    },
  },
  {
    label: '计费单价',
    value: 'ladderPriceNum',
    type: 'input',
    className: 'form-col-start-1',
    required: true,
    show: false,
    el: {
      clearable: true,
      disabled: true,
    },
  },
  {
    label: '计价精度',
    value: 'moneyUnit',
    type: 'select',
    list: 'moneyUnitList',
    className: 'form-col-start-1',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
  },
  {
    label: '计量精度',
    value: 'fromUsagePrecision',
    type: 'select',
    list: 'fromUsagePrecisionList',
    className: 'form-col-start-1',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    show: false,
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '计费比例',
    value: 'fromCalculateRatio',
    type: 'inputNumber',
    className: 'form-col-start-1',
    required: true,
    show: false,
    el: {
      clearable: true,
      precision: 2,
      controls: false,
      placeholder: '请输入计费比例',
    },
  },
  {
    label: '是否启用',
    value: 'isEnabled',
    type: 'slot',
    className: 'form-col-start-1',
    required: true,
  },
  {
    label: '收费月份',
    value: 'isAllMonth',
    type: 'select',
    list: 'isAllMonthList',
    className: 'form-col-start-1',
    event: 'isAllMonth',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
  },
  {
    label: '指定月份',
    value: 'generateFeeMonthList',
    type: 'select',
    list: 'monthList',
    className: 'form-col-start-1',
    event: 'generateFeeMonthList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    show: false,
    required: true,
    el: {
      clearable: true,
      multiple: true,
    },
  },
];
