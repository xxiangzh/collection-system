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
    value: 'chargeObjectId',
    type: 'select',
    event: 'chargeObjectId',
    list: 'spaceList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      filterable: true,
      remote: true,
      loading: false,
    },
  },
  // {
  //   label: '收费项',
  //   value: 'productNames',
  //   type: 'input',
  //   required: true,
  //   el: {
  //     disabled: true,
  //   },
  // },
  {
    label: '客户名称',
    value: 'customerName',
    type: 'input',
    required: true,
  },
  {
    label: '身份证号',
    value: 'certNo',
    type: 'input',
    required: true,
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
];

export const BTN_LIST = [
  { label: '保存', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];

export const FIELD_DETAIL_LIST = [
  {
    label: '物业项目',
    value: 'sendTime',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '楼栋房间号',
    value: 'receivableObjectNameNo',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '客户名称',
    value: 'receivableObjectNameNo',
    type: 'input',
    el: {
      disabled: true,
    },
  },
];
