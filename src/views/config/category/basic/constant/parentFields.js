export const RULES = {};

export const FIELD_LIST = [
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
    label: '业务类型',
    value: 'orderBuzCode',
    type: 'select',
    list: 'feeCategoriesTypeList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
    el: {
      clearable: true,
      filterable: true,
      disabled: true,
    },
  },
  // {
  //   label: '关联仪表项目',
  //   value: 'isEnergy',
  //   type: 'slot',
  //   required: true,
  //   className: 'form-col-start-1',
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
  {
    type: 'button',
    className: 'form-item--btns dialog-form-save-cancel',
  },
];

export const BTN_LIST = [
  { label: '确 定', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];
