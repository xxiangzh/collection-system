export const FIELD_LIST = [
  {
    label: '组织机构',
    value: 'deptId',
    type: 'tree-select',
    list: 'deptList',
    className: 'select-organiza',
    event: 'deptIdChange',
    el: {
      clearable: true,
      filterable: true,
    },
    defaultProps: {
      label: 'name',
      value: 'id',
    },
    showCheckbox: true,
  },
  {
    label: '本方开户行账户',
    value: 'accountNoList',
    type: 'select',
    list: 'accountNoList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      multiple: true,
      filterable: true,
      'collapse-tags': true,
      'popper-class': 'account-no-select-popper',
    },
  },
  {
    label: '对方账户',
    value: 'oppAccountNo',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '交易类型',
    value: 'fundTranType',
    type: 'select',
    list: 'fundTranTypeList',
    hidden: true,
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
    label: '状态',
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
];
