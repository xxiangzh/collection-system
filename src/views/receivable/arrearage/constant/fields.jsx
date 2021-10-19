export const RULES = {};

export const FIELD_LIST = [
  {
    label: '发送日期时间',
    value: 'sendTime',
    type: 'dateTimePicker',
    required: true,
  },
  {
    label: '短信模板文本',
    value: 'receivableObjectNameNo',
    type: 'textarea',
    el: {
      disabled: true,
    },
  },
  {
    label: '推送类型',
    value: 'pushType',
    type: 'select',
  },
  {
    label: '包含用量为0的客户',
    value: 'isIncludeZeroCustomer',
    type: 'slot',
  },
  {
    label: '包含本月费用违约金',
    value: 'productName',
    type: 'slot',
    el: {
      disabled: true,
    },
  },
  {
    label: '推送范围',
    value: 'receivableDate',
    type: 'input',
  },
  {
    label: '选择楼栋/房号',
    value: 'oldAmount',
    type: 'select',
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
];

export const BTN_LIST = [
  { label: '保存', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];
