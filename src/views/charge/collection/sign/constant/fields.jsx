export const RULES = {};

export const FIELD_LIST = [
  {
    label: '物业项目',
    value: 'projectName',
    type: 'input',
    required: true,
    el: {
      disabled: true,
    },
  },
  {
    label: '计费对象',
    value: 'spaceId',
    type: 'select',
    event: 'spaceId',
    list: 'spaceList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      filterable: true,
      remote: true,
      loading: false,
    },
  },
  {
    label: '客户名称',
    value: 'customerName',
    type: 'select',
    event: 'customerName',
    list: 'customerNameList',
    required: true,
    defaultProps: {
      label: 'name',
      value: 'name',
    },
    el: {
      filterable: true,
    },
  },
  {
    label: '证件类型',
    value: 'certType',
    type: 'select',
    event: 'certType',
    list: 'certTypeList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      filterable: true,
      disabled: false,
    },
  },
  {
    label: '证件号码',
    value: 'certNo',
    type: 'input',
    required: true,
    el: {
      clearable: true,
      disabled: false,
    },
  },
  {
    label: '收费项',
    value: 'products',
    type: 'select',
    list: 'collectionProductList',
    required: true,
    defaultProps: {
      label: 'productName',
      value: 'productId',
    },
    el: {
      clearable: true,
      multiple: true,
    },
  },
  {
    label: '托收机构',
    value: 'collectionOrgText',
    type: 'input',
    required: true,
    el: {
      disabled: true,
    },
  },
  {
    label: '开户银行',
    value: 'bankCode',
    type: 'select',
    event: 'bankCode',
    list: 'bankList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '开户银行',
    value: 'bankName',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '持卡人姓名',
    value: 'bankAccountName',
    type: 'input',
    required: true,
  },
  {
    label: '银行卡号',
    value: 'bankAccount',
    type: 'input',
    required: true,
  },
  {
    label: '协议号',
    value: 'signCode',
    type: 'input',
    required: true,
  },
];

export const BTN_LIST = [
  { label: '保存', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];
