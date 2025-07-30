export const FIELD_LIST = [
  {
    label: '分摊方案',
    value: 'shareRuleId',
    type: 'select',
    list: 'shareRuleList',
    // hidden: true,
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
    label: '应收月份',
    value: 'receivableMonth',
    type: 'date',
    // hidden: true,
    el: {
      clearable: true,
      type: 'month',
      'value-format': 'yyyy-MM',
    },
  },
  // {
  //   type: 'button',
  //   className: 'form-item--btns',
  // },
];
