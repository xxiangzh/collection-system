export const FIELD_LIST = [
  {
    label: '物业项目',
    value: 'projectId',
    type: 'select',
    event: 'projectId',
    list: 'projectList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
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
    required: true,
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
    value: 'spaceId',
    type: 'select',
    event: 'spaceId',
    list: 'spaceList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '客户名称',
    value: 'customerId',
    type: 'select',
    event: 'customerId',
    list: 'customerList',
    required: true,
    defaultProps: {
      label: 'name',
      value: 'id',
    },
    el: {
      clearable: true,
    },
  },
];
