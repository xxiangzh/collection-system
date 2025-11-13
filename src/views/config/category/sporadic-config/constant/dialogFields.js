export const RULES = {};

export const FIELD_LIST = [
  {
    label: '收费类别',
    value: 'categoryName',
    type: 'input',
    required: true,
    el: {
      disabled: true,
      clearable: true,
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
    label: '收费项编码',
    value: 'code',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
  },
  // {
  //   label: '计算精度',
  //   value: 'calPrecision',
  //   type: 'select',
  //   list: 'precisionList',
  //   defaultProps: {
  //     label: 'label',
  //     value: 'value',
  //   },
  //   el: {
  //     clearable: true,
  //   },
  // },
  {
    label: '是否工单收费项',
    value: 'isToIoc',
    type: 'slot',
    className: 'form-col-start-1',
    el: {
      clearable: true,
    },
  },
  {
    label: '是否提成',
    value: 'isDeduct',
    type: 'slot',
    className: 'form-col-start-1',
    el: {
      clearable: true,
    },
  },
  {
    label: '是否押金',
    value: 'isTemp',
    type: 'slot',
    className: 'form-col-start-1',
    el: {
      clearable: true,
    },
  },
  {
    label: '移动收费',
    value: 'isMobile',
    type: 'slot',
    className: 'form-col-start-1',
    el: {
      clearable: true,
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
      maxlength: '255',
    },
  },
  {
    label: '是否启用',
    value: 'isEnabled',
    type: 'slot',
    className: 'form-col-start-1',
    required: true,
    el: {
      clearable: true,
    },
  },
  // {
  //   label: '',
  //   value: 'text',
  //   type: 'slot',
  //   className: 'form-col-start-1',
  // },
  // {
  //   type: 'button',
  //   className: 'form-item--btns',
  // },
];

export const FIELD_NEW_TYPE = [
  {
    label: '收费类别',
    value: 'name',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '收费类别编码',
    value: 'code',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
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
    label: '是否开具发票',
    value: 'isInvoice',
    type: 'slot',
    required: true,
    el: {
      clearable: true,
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
    label: '备注',
    value: 'description',
    type: 'textarea',
    el: {
      type: 'textarea',
      rows: 4,
      clearable: true,
      // maxlength: 50,
      // showWordLimit: true,
    },
  },
];

export const BTN_LIST = [
  { label: '确 定', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];
