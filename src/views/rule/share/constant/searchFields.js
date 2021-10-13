export const FIELD_LIST = [
  {
    label: '物业项目',
    value: 'projectId',
    type: 'select',
    list: 'projectList',
    event: 'setProjectId',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
  },
  { label: '分摊方案', value: 'name', type: 'input' },
  {
    label: '分摊方式',
    value: 'type',
    type: 'select',
    list: 'shareWaylist',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '分摊基数类型',
    value: 'way',
    type: 'select',
    list: 'shareTypeList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '分摊值计入',
    value: 'productId', // TODO:修改
    type: 'select',
    list: 'shareValueList',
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
