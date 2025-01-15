export const FIELD_LIST = [
  {
    label: '业务模块',
    value: 'buzModule',
    type: 'select',
    list: 'buzModuleSet',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      filterable: true,
    },
  },
  {
    label: '审核状态',
    value: 'state',
    type: 'select',
    list: 'approvalResultStatusList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      filterable: true,
    },
  },
  {
    label: '操作类型',
    value: 'operatorType',
    type: 'select',
    list: 'operatorTypeMap',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      filterable: true,
    },
  },
  {
    label: '对象',
    value: 'operatorObj',
    type: 'select',
    list: 'operatorObjMap',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      filterable: true,
    },
  },
  // {
  //   label: '编号',
  //   value: 'no',
  //   type: 'input',
  //   el: {
  //     clearable: true,
  //   },
  // },
];
