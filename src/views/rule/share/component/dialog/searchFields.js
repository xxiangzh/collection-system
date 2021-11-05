export const METER_LIST = [
  {
    label: '仪表号',
    value: 'roomNo',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '仪表分类',
    value: 'buildingId',
    type: 'select',
    list: 'buildingsList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    // el: {
    //   clearable: true,
    // },
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
];
export const METER_ADD_LIST = [
  {
    label: '空间名称',
    value: 'roomNo',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '仪表号',
    value: 'roomNo',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '仪表分类',
    value: 'buildingId',
    type: 'select',
    list: 'buildingsList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    // el: {
    //   clearable: true,
    // },
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
];
export const OBJECT_LIST = [
  {
    label: '楼栋单元',
    value: 'buildingId',
    type: 'select',
    list: 'buildingsList',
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
    label: '楼层',
    value: 'roomNo',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '房间号',
    value: 'roomNo',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '空置房',
    value: 'buildingId',
    type: 'select',
    list: 'buildingsList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    // el: {
    //   clearable: true,
    // },
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
];
