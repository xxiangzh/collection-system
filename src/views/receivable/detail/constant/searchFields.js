export const FIELD_LIST = [
  {
    label: '公司',
    value: 'companyId',
    type: 'select',
    list: 'companyList',
    hidden: true,
    event: 'companyList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '城市',
    value: 'cityCode',
    type: 'slot',
    hidden: true,
  },
  {
    label: '项管中心',
    value: 'masterOrganizationId',
    type: 'select',
    event: 'projectManageList',
    list: 'projectManageList',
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
    label: '物业项目',
    value: 'projectId',
    type: 'select',
    list: 'projectList',
    event: 'projectId',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
  },
  {
    label: '客户名称',
    value: 'customerName',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
      placeholder: '请输入客户名称或手机号',
    },
  },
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
    label: '房间号',
    value: 'roomNo',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '应收来源',
    value: 'sourceType',
    type: 'select',
    hidden: true,
    list: 'sourceList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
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
    type: 'button',
    className: 'form-item--btns',
  },
];
