export const RULES = {};

export const FIELD_LIST = [
  {
    label: '商户号',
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
    type: 'button',
    className: 'form-item--btns dialog-form-save-cancel',
  },
];

export const BTN_LIST = [
  { label: '保 存', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];
