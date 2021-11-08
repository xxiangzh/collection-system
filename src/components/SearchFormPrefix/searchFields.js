export const FIELD_LIST = [
  // {
  //   label: '公司',
  //   value: 'companyId',
  //   type: 'select',
  //   list: 'companyList',
  //   hidden: true,
  //   event: 'companyList',
  //   defaultProps: {
  //     label: 'label',
  //     value: 'value',
  //   },
  //   el: {
  //     clearable: true,
  //   },
  // },
  // {
  //   label: '城市',
  //   value: 'cityCode',
  //   type: 'slot',
  //   hidden: true,
  // },
  {
    label: '所在城市',
    value: 'cityCode',
    type: 'select',
    event: 'cityList',
    list: 'cityList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  // {
  //   label: '项管中心',
  //   value: 'masterOrganizationId',
  //   type: 'select',
  //   event: 'projectManageList',
  //   list: 'projectManageList',
  //   hidden: true,
  //   defaultProps: {
  //     label: 'label',
  //     value: 'value',
  //   },
  //   el: {
  //     clearable: true,
  //   },
  // },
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
    el: {
      filterable: true,
    },
  },
];
