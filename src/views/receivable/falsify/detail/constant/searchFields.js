export const DEDUCTION_LIST = [
  {
    value: 0,
    label: '新增违约金',
  },
  {
    value: 1,
    label: '违约金减免',
  },
];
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
    event: 'cityList',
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
    defaultProps: {
      label: 'label',
      value: 'value',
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
    label: '来源单号',
    value: 'receivableId',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '收费类别',
    value: 'productId',
    type: 'select',
    list: 'feeList',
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
    label: '违约类型',
    value: 'isDeduction',
    type: 'select',
    list: 'deductionList',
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
    label: '客户',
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
