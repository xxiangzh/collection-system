export const FIELD_LIST = [
  {
    label: '分摊类型',
    value: 'shareRuleWay',
    type: 'select',
    list: 'shareWayList',
    className: 'el-form-label-110',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      className: 'el-form-label-110',
    },
  },
  {
    label: '分摊值计入',
    value: 'productId',
    type: 'select',
    list: 'shareValueList',
    className: 'el-form-label-110',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  { label: '分摊方案', value: 'shareRuleNameOrCode', hidden: true, type: 'input' },
  {
    label: '分摊方式',
    value: 'shareRuleType',
    type: 'select',
    list: 'shareTypeList',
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
    label: '房间号',
    value: 'roomNo',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  // {
  //   type: 'button',
  //   className: 'form-item--btns',
  // },
];

export const METER_LIST = [
  {
    label: '仪表号',
    value: 'meterNo',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '仪表分类',
    value: 'meterType',
    type: 'select',
    list: 'meterTypeList',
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
export const METER_ADD_LIST = [
  {
    label: '空间名称',
    value: 'spaceName',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '仪表号',
    value: 'meterNo',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '仪表分类',
    value: 'meterType',
    type: 'select',
    list: 'meterTypeList',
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
export const OBJECT_LIST = [
  {
    label: '楼栋单元',
    value: 'buildingId',
    type: 'select',
    list: 'buildingsList',
    event: 'buildingId',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      filterable: true,
      style: {
        width: '150px',
      },
    },
  },
  {
    label: '楼层',
    value: 'floorNo',
    type: 'select',
    list: 'floorList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      filterable: true,
      style: {
        width: '150px',
      },
    },
  },
  {
    label: '房间号',
    value: 'roomNo',
    type: 'input',
    el: {
      disabled: true,
      clearable: true,
      style: {
        width: '150px',
      },
    },
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
];
export const OBJECT_ADD_LIST = [
  {
    label: '楼栋单元',
    value: 'buildingId',
    type: 'select',
    list: 'buildingsList',
    event: 'buildingId',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      filterable: true,
      style: {
        width: '150px',
      },
    },
  },
  {
    label: '楼层',
    value: 'floorNo',
    type: 'select',
    list: 'floorList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      filterable: true,
      style: {
        width: '150px',
      },
    },
  },
  {
    label: '房间号',
    value: 'roomNo',
    type: 'input',
    el: {
      disabled: true,
      clearable: true,
      style: {
        width: '150px',
      },
    },
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
];
