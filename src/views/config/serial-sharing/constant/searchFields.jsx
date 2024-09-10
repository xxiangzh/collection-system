export const FIELD_LIST = [
  {
    label: '收费类型',
    value: 'chargeBusinessType',
    type: 'select',
    list: 'chargeBusinessTypeList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    hidden: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '分账方式',
    value: 'sharingWay',
    type: 'select',
    list: 'sharingWayList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    hidden: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '状态',
    value: 'isEnabled',
    type: 'select',
    list: 'orList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    hidden: true,
    el: {
      clearable: true,
    },
  },
];
