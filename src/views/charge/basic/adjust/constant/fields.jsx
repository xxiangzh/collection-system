export const RULES = {};

export const FIELD_LIST = [
  {
    label: '应收调整单号',
    value: 'no',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: ' 应收明细单号',
    value: 'receivableNo',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '物业项目',
    value: 'projectName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '楼栋单元房间号',
    value: 'buildFloorRoom',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '收费项',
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
    label: '客户名称',
    value: 'ownerName',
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
    label: '原调整月份',
    value: 'oldAdjustDate',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '调整月份',
    value: 'adjustDate',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '原调整金额',
    value: 'oldAmount',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '调整金额',
    value: 'amount',
    type: 'inputNumber',
    el: {
      precision: 2,
      controls: false,
      placeholder: '请输入调整金额',
      disabled: true,
    },
  },
  {
    type: 'button',
    className: 'form-item--btns dialog-form-save-cancel',
  },
];

export const BTN_LIST = [
  { label: '提 交', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];
