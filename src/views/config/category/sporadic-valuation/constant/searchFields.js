export const FIELD_LIST = [
  {
    label: '收费类别',
    value: 'categoryId',
    type: 'select',
    list: 'categoryList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '是否启用',
    value: 'isEnabled',
    type: 'select',
    list: 'enableList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '名称',
    value: 'name',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
];

// export const typeObj = {
//   value: 'FIXED',
// };

export const FORM_FIELD_LIST = [
  {
    label: '计价方案名称',
    value: 'name',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
    initValue: '',
  },
  // {
  //   label: '编码',
  //   value: 'code',
  //   type: 'input',
  //   required: true,
  //   el: {
  //     clearable: true,
  //   },
  // },
  {
    label: '收费类别',
    value: 'categoryId',
    type: 'select',
    list: 'categoryList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    event: 'categoryEvent',
    required: true,
    initValue: '',
  },
  {
    label: '收费项',
    value: 'productId',
    type: 'select',
    list: 'productList',
    defaultProps: {
      label: 'name',
      value: 'id',
    },
    required: true,
    initValue: '',
  },
  {
    label: '计价方式',
    value: 'valuationType',
    type: 'select',
    list: 'valuationTypeList',
    event: 'valuationTypeEvent',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
    initValue: 'FIXED',
  },
  /* ---------------------- 固定收费 ---------------------*/
  {
    // 固定收费
    show_flag: 'FIXED',
    label: '单价',
    value: 'price',
    type: 'inputNumber',
    show: true,
    required: true,
    event: 'price',
    el: {
      controls: false,
      clearable: true,
      placeholder: '请输入单价',
    },
    initValue: '',
  },
  /* ---------------------- 单价收费 ---------------------*/
  {
    //  单价收费
    show_flag: 'UNIT',
    label: '单价',
    value: 'price',
    type: 'slot',
    show: false,
    required: true,
    el: {
      clearable: true,
      type: 'number',
    },
  },
  {
    // 多单价收费
    show_flag: 'MULTI_UNIT',
    // label: '单价',
    value: 'unitPriceList',
    type: 'slotChunk',
    show: false,
    initValue: [
      {
        price: undefined,
        type: '',
      },
    ],
  },
  {
    // 单价收费
    show_flag: ['UNIT', 'MULTI_UNIT'],
    label: '最低价格',
    value: 'minAmount',
    type: 'inputNumber',
    required: true,
    show: false,
    event: 'minAmount',
    el: {
      controls: false,
      clearable: true,
      placeholder: '请输入最低价格',
    },
  },
  /* ---------------------- 阶梯收费 ---------------------*/
  {
    // 阶梯收费
    show_flag: 'LADDER',
    label: '单位',
    value: 'unit',
    type: 'select',
    list: 'unitList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    show: false,
    required: true,
    initValue: '',
  },
  {
    // 阶梯图
    show_flag: 'LADDER',
    label: '',
    value: 'ladderPrice',
    type: 'slot',
    show: false,
    required: true,
    className: 'ladder-price',
    el: {
      clearable: true,
    },
    initValue: [],
  },
  {
    // 除固定收费外的其他收费方式
    show_flag: 'LADDER',
    label: '最低价格',
    value: 'minAmount',
    type: 'inputNumber',
    required: true,
    show: false,
    event: 'minAmount',
    inputLimitProps: { limit: 2, type: '+' },
    el: {
      controls: false,
      clearable: true,
      placeholder: '请输入最低价格',
    },
  },
  {
    label: '备注',
    value: 'description',
    type: 'input',
    el: {
      type: 'textarea',
      rows: 3,
      'show-word-limit': true,
      maxlength: '200',
    },
    initValue: '',
  },
  {
    label: '是否启用',
    value: 'isEnabled',
    type: 'slot',
    className: 'form-col-start-1',
    required: true,
    initValue: true,
  },
  // {
  //   type: 'button',
  //   className: 'form-item--btns',
  // },
];

const price = (rule, value, callback) => {
  if (value < 0) {
    return callback(new Error('价格不能为负数'));
  }
  callback();
};

export const RULES = {
  price: [{ validator: price, trigger: 'blur' }],
  minAmount: [{ validator: price, trigger: 'blur' }],
};
export const BTN_LIST = [
  { label: '提 交', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];
