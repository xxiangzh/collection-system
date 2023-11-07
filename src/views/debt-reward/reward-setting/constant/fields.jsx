export const FIELD_LIST = [
  {
    label: '分润方案名称',
    value: 'clearName',
    type: 'input',
    required: true,
    el: {
      clearable: true,
      maxlength: 20,
      'show-word-limit': true,
      style: 'width: 350px',
    },
  },
  {
    label: '方案级别',
    value: 'billType',
    event: 'billType',
    type: 'select',
    list: 'billTypeList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      style: 'width: 350px',
    },
  },
  {
    label: '物业项目',
    value: 'projectId',
    event: 'projectId',
    type: 'select',
    list: 'projectList',
    required: true,
    show: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      style: 'width: 350px',
    },
  },
  {
    label: '', // 计提组
    value: 'configDetailList',
    type: 'slot',
    labelWidth: '0px',
  },
];
