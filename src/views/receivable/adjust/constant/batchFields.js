export const RULES = {};

export const FIELD_LIST = [
  {
    label: '物业项目',
    value: 'projectName',
    type: 'input',
    event: 'projectId',
    el: {
      clearable: true,
      disabled: true,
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
    label: '收费类别',
    value: 'productId',
    type: 'select',
    list: 'feeList',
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

export const COLUMNS = [
  {
    label: '物业项目名称',
    prop: 'projectName',
    showOverflowTooltip: true,
  },
  {
    label: '楼栋房间号',
    prop: 'receivableObjectNameNo',
    showOverflowTooltip: true,
  },
  {
    label: '客户名称',
    prop: 'customerName',
  },
  {
    label: '应收月份',
    prop: 'receivableDate',
    showOverflowTooltip: true,
  },
  {
    label: '收费类别',
    prop: 'productName',
    showOverflowTooltip: true,
  },
  {
    label: '应收金额',
    prop: 'amount',
    showOverflowTooltip: true,
  },
  {
    label: '调整金额',
    prop: 'adjustAmount',
    showOverflowTooltip: true,
  },
];
