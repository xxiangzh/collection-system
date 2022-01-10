export const RULES = {};

export const FIELD_LIST_REFUND = [
  {
    label: '收款单号',
    value: 'projectId',
    type: 'input',
    required: true,
    el: {
      disabled: true,
      filterable: true,
    },
  },
  {
    label: '物业项目',
    value: 'projectId',
    type: 'input',
    required: true,
    el: {
      disabled: true,
      filterable: true,
    },
  },
  {
    label: '楼栋单元号房间号',
    value: 'buildFloorRoom',
    type: 'input',
    required: true,
    el: { disabled: true },
  },
  {
    label: '客户名称',
    value: 'id',
    type: 'input',
    required: true,
    el: { disabled: true },
  },
  {
    label: '收费类别',
    value: 'buildingId',
    type: 'input',
    required: true,
    el: { disabled: true },
  },
  {
    label: '收据号',
    value: 'receivableDate',
    type: 'input',
    required: true,
    el: { disabled: true },
  },
  {
    label: '开票状态',
    value: 'receivableDate',
    type: 'input',
    required: true,
    el: { disabled: true },
  },
  {
    label: '退款单号',
    value: 'receivableDate',
    type: 'input',
    required: true,
    el: { disabled: true },
  },
  {
    label: '退款金额',
    value: 'receivableDate',
    type: 'input',
    required: true,
    el: { disabled: true },
  },
  // {
  //   type: 'button',
  //   className: 'form-item--btns dialog-form-save-cancel',
  // },
];
export const BTN_LIST = [
  { label: '提 交', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];
