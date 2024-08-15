export const FIELD_LIST = [
  {
    label: '仪表分类',
    value: 'meterType',
    type: 'select',
    list: 'meterTypeList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {},
  },
  {
    label: '仪表位置',
    value: 'location',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '楼栋单元',
    value: 'buildingId',
    type: 'select',
    event: 'buildingId',
    list: 'buildingsList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      filterable: true,
      // multiple: true,
      // 'collapse-tags': true,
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
];
