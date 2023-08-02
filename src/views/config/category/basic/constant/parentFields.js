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
    type: 'button',
    className: 'form-item--btns dialog-form-save-cancel',
  },
];

export const BTN_LIST = [
  { label: '确 定', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];
