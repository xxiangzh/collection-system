export const FIELD_PUBLIC_LIST = [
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
    label: '公区名称',
    value: 'publicareaName',
    type: 'input',
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
];
export const FIELD_BUSINESS_LIST = [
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
    label: '规划房号',
    value: 'planHouseId',
    type: 'select',
    list: 'planhouseList',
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
    label: '经营房号',
    value: 'roomNo',
    type: 'input',
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
];
export const FIELD_PLAN_LIST = [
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
    label: '房号',
    value: 'roomNo',
    type: 'input',
    el: {
      clearable: true,
      filterable: true,
    },
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
];
export const TAB_ARR = {
  '/contract/rent': [
    {
      label: '从经营房屋选择',
      list: 'managehouseList',
      value: '2',
      valueType: 'MANAGEHOUSE',
    },
    {
      label: '从规划房屋中选择',
      list: 'planhouseList',
      value: '3',
      valueType: 'PLANHOUSE',
    },
  ],
  '/contract/multi': [
    {
      label: '从公区选择',
      list: 'publicareaList',
      value: '1',
      valueType: 'PUBLICAREA',
    },
    {
      label: '从经营房屋选择',
      list: 'managehouseList',
      value: '2',
      valueType: 'MANAGEHOUSE',
    },
    {
      label: '从规划房屋中选择',
      list: 'planhouseList',
      value: '3',
      valueType: 'PLANHOUSE',
    },
  ],
};
