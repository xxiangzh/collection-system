export const FIELD_LIST = [
  {
    label: '方案名称',
    value: 'name',
    type: 'input',
    required: true,
    el: {
      clearable: true,
      maxlength: 50,
    },
  },
  {
    label: '适用范围',
    value: 'score',
    type: 'select',
    list: 'scoreList',
    event: 'score',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
  },
  {
    label: '月份规则',
    value: 'monthRule',
    type: 'select',
    list: 'monthRuleList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
  },
  {
    label: '收费项规则',
    value: 'productRule',
    type: 'select',
    list: 'productRuleList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
  },
  {
    label: '违约金规则',
    value: 'penalRule',
    type: 'select',
    list: 'penalRuleList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
  },
  {
    label: '分配',
    value: 'applyProjects',
    type: 'select',
    list: 'applyProjectsList',
    show: false,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
    el: {
      clearable: true,
      multiple: true,
      'collapse-tags': true,
    },
  },
];
