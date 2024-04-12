export const RULES = {};

export const FIELD_LIST = [
  {
    label: '子商户号',
    value: 'shopperNo',
    type: 'input',
    required: true,
  },
  {
    label: '商户名称',
    value: 'shopperName',
    type: 'input',
    required: true,
  },
  {
    label: '用户名',
    value: 'shopperAccount',
    type: 'input',
    required: true,
  },
  {
    label: '密码',
    value: 'shopperPassword',
    type: 'input',
    required: true,
    el: {
      type: 'password',
    },
  },
  {
    label: '确认密码',
    value: 'shopperPasswordReset',
    type: 'input',
    required: true,
    el: {
      type: 'password',
    },
  },
  {
    label: '托收日期',
    value: 'collectionDateArr',
    list: 'collectionDateList',
    event: 'collectionDateArr',
    type: 'select',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      filterable: true,
      multiple: true,
      'multiple-limit': 3,
      hiddenSelectAll: true,
    },
  },
  {
    label: '托收时间',
    value: 'collectionTime',
    type: 'time',
    el: {
      'value-format': 'HH:mm:ss',
    },
  },
  {
    label: '优先级',
    value: 'priority',
    type: 'inputNumber',
    required: true,
    el: {
      min: 1,
      precision: 0,
      controls: false,
      placeholder: '请输入优先级',
    },
  },
  // {
  //   label: '状态',
  //   value: 'isEnabled',
  //   type: 'slot',
  //   required: true,
  // },
  {
    label: '是否托收违约金',
    value: 'isCollectPenal',
    type: 'radio',
    list: 'orList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
  },
];

export const FIELD_LIST_BANKING = [
  {
    label: '所在城市',
    value: 'bankCity',
    type: 'select',
    list: 'citysList',
    required: true,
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
    label: '托收银行',
    value: 'bankCode',
    type: 'select',
    list: 'banksList',
    required: true,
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
    label: '托收代码',
    value: 'collectionCode',
    type: 'input',
    required: true,
  },
  {
    label: '代办机构号',
    value: 'agentOrgNo',
    type: 'input',
    required: true,
  },
  {
    label: '公司代码',
    value: 'shopperNo',
    type: 'input',
    required: true,
  },
  {
    label: '公司名称',
    value: 'shopperName',
    type: 'input',
    required: true,
  },
  {
    label: '公司账号',
    value: 'shopperAccount',
    type: 'input',
    required: true,
  },
  {
    label: '官方签约地址',
    value: 'signWebUrl',
    type: 'input',
    required: true,
  },
  {
    label: '托收日期',
    value: 'collectionDateArr',
    list: 'collectionDateList',
    event: 'collectionDateArr',
    type: 'select',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      filterable: true,
      multiple: true,
      'multiple-limit': 3,
      hiddenSelectAll: true,
    },
  },
  {
    label: '优先级',
    value: 'priority',
    type: 'inputNumber',
    required: true,
    el: {
      min: 1,
      precision: 0,
      controls: false,
      placeholder: '请输入优先级',
    },
  },
];

export const FIELD_TL_LIST = [
  {
    label: '商户名称',
    value: 'shopperName',
    type: 'input',
    required: true,
  },
  {
    label: '商户号',
    value: 'shopperNo',
    type: 'input',
    required: true,
  },
  {
    label: '用户名',
    value: 'shopperAccount',
    type: 'input',
    required: true,
  },
  {
    label: '密码',
    value: 'shopperPassword',
    type: 'input',
    required: true,
    el: {
      type: 'password',
    },
  },
  {
    label: '公钥证书',
    value: 'rsaPubUrl',
    type: 'slot',
    required: true,
  },
  {
    label: '私钥文件',
    value: 'rsaPfxUrl',
    type: 'slot',
    required: true,
  },
  {
    label: '私钥密码',
    value: 'rsaPfxPass',
    type: 'input',
    required: true,
    el: {
      type: 'password',
    },
  },
  {
    label: '托收日期',
    value: 'collectionDateArr',
    list: 'collectionDateList',
    event: 'collectionDateArr',
    type: 'select',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      filterable: true,
      multiple: true,
      'multiple-limit': 3,
      hiddenSelectAll: true,
    },
  },
  {
    label: '托收时间',
    value: 'collectionTime',
    type: 'time',
    el: {
      'value-format': 'HH:mm:ss',
    },
  },
  {
    label: '优先级',
    value: 'priority',
    type: 'inputNumber',
    required: true,
    el: {
      min: 1,
      precision: 0,
      controls: false,
      placeholder: '请输入优先级',
    },
  },
  {
    label: '是否托收违约金',
    value: 'isCollectPenal',
    type: 'radio',
    list: 'orList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
  },
];
