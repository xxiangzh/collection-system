export const RULES = {};

export const FIELD_LIST = [
  {
    label: '托收机构',
    value: 'collectionOrg',
    type: 'select',
    list: 'collectionOrgList',
    event: 'collectionOrg',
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
    label: '所属城市',
    value: 'cityCode',
    type: 'select',
    event: 'cityList',
    list: 'cityList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    // required: true,
    el: {
      clearable: true,
      filterable: true,
    },
  },
  {
    label: '物业项目',
    value: 'projectId',
    type: 'select',
    list: 'projectList',
    event: 'projectId',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      filterable: true,
    },
  },
  {
    label: '商户名称',
    value: 'shopperName',
    type: 'input',
    // required: true,
    el: {
      disabled: true,
    },
  },
  {
    label: '托收月份',
    value: 'collectionMonth',
    type: 'date',
    required: true,
    el: {
      disabled: true,
      type: 'month',
    },
  },
  {
    label: '是否托收违约金',
    value: 'isCollectPenal',
    type: 'slot',
    required: true,
  },
  {
    label: '',
    value: 'button',
    type: 'slot',
  },
  // {
  //   type: 'button',
  //   className: 'form-item--btns',
  // },
];

// export const BTN_LIST = [
//   { label: '确 定', type: 'primary', event: 'save' },
//   // { label: '取 消', event: 'cancel' },
// ];
