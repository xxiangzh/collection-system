export const RULES = {};

// export const FIELD_LIST_NEW = [
//   {
//     label: '物业项目',
//     value: 'projectId',
//     type: 'select',
//     list: 'projectList',
//     event: 'projectId',
//     required: true,
//     defaultProps: {
//       label: 'label',
//       value: 'value',
//     },
//     el: {
//       filterable: true,
//     },
//   },
//   {
//     label: '楼栋单元号房间号',
//     value: 'buildFloorRoom',
//     type: 'input',
//     required: true,
//     el: {},
//   },
//   {
//     label: '客户名称',
//     value: 'id',
//     type: 'input',
//     required: true,
//     el: {},
//   },
//   {
//     label: '收费类别',
//     value: 'buildingId',
//     type: 'select',
//     list: 'buildingsList',
//     required: true,
//     defaultProps: {
//       label: 'label',
//       value: 'value',
//     },
//     el: {
//       clearable: true,
//       filterable: true,
//     },
//   },
//   {
//     label: '月结月份',
//     value: 'receivableDate',
//     type: 'date',
//     hidden: true,
//     required: true,
//     el: {
//       clearable: true,
//       filterable: true,
//       type: 'month',
//     },
//   },
//   {
//     label: '金额',
//     value: 'penalMoney',
//     type: 'input',
//     required: true,
//     el: {},
//   },
//   // {
//   //   type: 'button',
//   //   className: 'form-item--btns dialog-form-save-cancel',
//   // },
// ];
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
  // {
  //   type: 'button',
  //   className: 'form-item--btns dialog-form-save-cancel',
  // },
];
export const FIELD_LIST_RED = [
  {
    label: '单据类型',
    value: 'projectId',
    type: 'input',
    required: true,
    el: {
      disabled: true,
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
    label: '收款单号',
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
    label: '收款时间',
    value: 'receivableDate',
    type: 'input',
    required: true,
    el: { disabled: true },
  },
  {
    label: '收款渠道',
    value: 'receivableDate',
    type: 'input',
    required: true,
    el: { disabled: true },
  },
  {
    label: '收款人',
    value: 'receivableDate',
    type: 'input',
    required: true,
    el: { disabled: true },
  },
  {
    label: '支付机构',
    value: 'receivableDate',
    type: 'input',
    required: true,
    el: { disabled: true },
  },
  {
    label: '资金管理方式',
    value: 'receivableDate',
    type: 'input',
    required: true,
    el: { disabled: true },
  },
  {
    label: '收款账户',
    value: 'receivableDate',
    type: 'input',
    required: true,
    el: { disabled: true },
  },
  {
    label: '金额',
    value: 'receivableDate',
    type: 'input',
    required: true,
    el: { disabled: true },
  },
  {
    label: '备注',
    value: 'receivableDate1',
    type: 'input',
    // required: true,
    className: 'form-item-red',
    el: { type: 'textarea', size: 'medium' },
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
