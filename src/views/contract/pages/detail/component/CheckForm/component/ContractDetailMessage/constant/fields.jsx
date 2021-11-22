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
      filterable: true
    },
  },
  {
    label: '公共区域名称',
    value: 'name',
    type: 'input',
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
]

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
      filterable: true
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
      filterable: true
    },
  },
  {
    label: '经营房号',
    value: 'no',
    type: 'input',
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
]