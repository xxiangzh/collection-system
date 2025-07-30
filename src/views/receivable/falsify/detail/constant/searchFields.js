export const FIELD_LIST = [
  {
    label: '楼栋单元',
    value: 'buildingIdList',
    type: 'select',
    list: 'buildingsList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      filterable: true,
      multiple: true,
      'collapse-tags': true,
    },
  },
  {
    label: '计费对象',
    value: 'chargeObjectName',
    type: 'input',
    el: {
      clearable: true,
      placeholder: '请输入楼栋/房号/公区',
    },
  },
  {
    label: '收费项',
    value: 'productId',
    type: 'select',
    hidden: true,
    list: 'feeList',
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
  //   label: '状态',
  //   value: 'penalStatus',
  //   type: 'select',
  //   list: 'penalStatusList',
  //   hidden: true,
  //   defaultProps: {
  //     label: 'label',
  //     value: 'value',
  //   },
  //   el: {
  //     clearable: true,
  //   },
  // },
  {
    label: '应收月份',
    value: 'receivableMonthStartAndEnd',
    type: 'date',
    hidden: true,
    el: {
      type: 'monthrange',
      'value-format': 'yyyy-MM',
    },
  },
  {
    label: '客户名称',
    value: 'customerName',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  // {
  //   label: '客户状态',
  //   value: 'customerStatus',
  //   type: 'select',
  //   list: 'customerStatusList',
  //   hidden: true,
  //   defaultProps: {
  //     label: 'label',
  //     value: 'value',
  //   },
  //   el: {
  //     clearable: true,
  //   },
  // },
  {
    label: '业主名称',
    value: 'ownerName',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '业主状态',
    value: 'ownerStatus',
    type: 'select',
    list: 'customerStatusList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '实际应缴金额',
    value: 'penalAmountIdent',
    type: 'select',
    list: 'penalAmountIdentTypeList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: false,
    },
  },
];
