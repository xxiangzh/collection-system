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
    type: 'select',
    list: 'cityList',
    event: 'cityList',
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
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '关联对象',
    value: 'chargeObjectType',
    type: 'select',
    list: 'linkObjectList',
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
    label: '关联对象号',
    value: 'chargeObjectNameNo',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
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
  {
    type: 'button',
    className: 'form-item--btns',
  },
];
