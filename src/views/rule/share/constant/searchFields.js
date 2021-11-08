export const FIELD_LIST = [
  {
    label: '物业项目',
    value: 'projectId',
    type: 'select',
    list: 'projectList',
    event: 'setProjectId',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
  },
  { label: '分摊方案', value: 'name', type: 'input' },
  {
    label: '分摊方式',
    value: 'type',
    type: 'select',
    list: 'shareWaylist',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '分摊基数类型',
    value: 'way',
    type: 'select',
    list: 'shareTypeList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '分摊值计入',
    value: 'productId',
    type: 'select',
    list: 'shareValueList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
];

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
