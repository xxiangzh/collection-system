export const FIELD_LIST = [
  {
    label: '收单机构来源',
    value: 'orgSource',
    type: 'select',
    list: 'orgSourceList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      disabled: true,
    },
  },
  {
    label: '收单机构',
    value: 'chargeOrgId',
    type: 'select',
    list: 'chargeOrgIdList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      disabled: true,
    },
  },
  {
    label: '系统收款方式',
    value: 'payWay',
    type: 'select',
    list: 'payWayList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
  },
  {
    label: '收款方式编码',
    value: 'code',
    type: 'input',
    required: true,
    el: {
      clearable: true,
      maxlength: 20,
    },
  },
  {
    label: '收款方式名称',
    value: 'name',
    type: 'input',
    required: true,
    el: {
      clearable: true,
      maxlength: 30,
    },
  },
  {
    label: '适用范围',
    value: 'applyProjectsPre',
    type: 'select',
    list: 'applyProjects',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
    event: 'applyChange',
    el: {
      clearable: true,
      multiple: true,
    },
  },
];
