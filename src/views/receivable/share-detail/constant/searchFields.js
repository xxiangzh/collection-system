export const FIELD_LIST = [
  {
    label: '公司名称',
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
    label: '分摊方案',
    value: 'shareRuleId',
    type: 'select',
    list: 'shareRuleList',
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
    label: '应收月份',
    value: 'receivableDate',
    type: 'slot',
    hidden: true,
    // list: 'sourceList',
    // defaultProps: {
    //   label: 'label',
    //   value: 'value',
    // },
    // el: {
    //   clearable: true,
    // },
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
];
