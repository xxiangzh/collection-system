export const FIELD_LIST = [
  {
    label: '分润业务',
    value: 'bizType',
    event: 'bizType',
    type: 'select',
    list: 'bizTypeList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      style: 'width: 350px',
      disabled: false,
    },
  },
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
    label: '实时提现比例',
    value: 'withdrawRate',
    type: 'input',
    slot: 'append',
    slotName: '%',
    required: true,
    show: false,
    'v-inputLimit': { limit: 2, type: '+', min: 0, max: 100 },
    el: {
      clearable: true,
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
    label: '分润时间',
    value: 'debtsTimeType',
    type: 'select',
    list: 'debtsTimeTypeList',
    required: true,
    show: false,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      style: 'width: 100px',
    },
    appendItems: [
      {
        label: '天数',
        value: 'debtsTimeDays',
        type: 'input',
        slot: 'append',
        slotName: '天',
        required: true,
        'v-inputLimit': { limit: 0, type: '+', min: 0 },
        el: {
          clearable: true,
        },
      },
    ],
  },
  {
    label: '', // 计提组
    value: 'configDetailList',
    type: 'slot',
    labelWidth: '0px',
  },
];
