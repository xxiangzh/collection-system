export const RULES = {};

export const FIELD_LIST = [
  {
    label: '物业项目',
    value: 'projectName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '楼栋单元号',
    value: 'receivableObjectNameNo',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '业主名称',
    value: 'ownerName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '客户名称',
    value: 'customerName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '子收费类别',
    value: 'productName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '应收月份',
    value: 'receivableDate',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '应收金额',
    value: 'oldAmount',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '调整月份',
    value: 'newData',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '调整金额',
    value: 'amount',
    type: 'inputNumber',
    required: true,
    el: {
      precision: 2,
      controls: false,
      placeholder: '请输入调整金额',
    },
  },
  {
    label: '调整说明',
    value: 'description',
    type: 'input',
    el: {
      type: 'textarea',
      row: 5,
    },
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
