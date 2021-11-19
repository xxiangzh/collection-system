export const RULES = {};

export const FIELD_LIST = [
  {
    label: '物业项目',
    value: 'projectId',
    type: 'select',
    list: 'projectList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
    el: {
      clearable: true,
      disabled: false,
    },
  },
  {
    label: '分摊方案名称',
    value: 'shareRuleName',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '分摊方案编码',
    value: 'shareRuleCode	',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '分摊方式',
    value: 'shareRuleWay',
    type: 'select',
    list: 'shareWayList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '分摊基数类型',
    value: 'shareRuleType',
    type: 'select',
    list: 'shareTypeList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '分摊值计入',
    value: 'productId',
    type: 'select',
    list: 'shareValueList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '状态',
    value: 'isEnable',
    type: 'slot',
    className: 'form-col-start-1',
    el: {
      clearable: true,
    },
  },
];

export const BTN_LIST = [
  { label: '确 定', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];
