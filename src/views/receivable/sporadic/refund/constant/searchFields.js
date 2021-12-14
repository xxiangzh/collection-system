export const FIELD_LIST = [
  {
    label: '楼栋单元房间号',
    value: 'roomNo',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '客户名称',
    value: 'customerName',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '退款单号',
    value: 'receivableId',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '收据号',
    value: 'receivableId',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '月结月份',
    value: 'receivableDate',
    type: 'date',
    hidden: true,
    el: {
      clearable: true,
      filterable: true,
      type: 'month',
    },
  },
  {
    label: '收费类别',
    value: 'productId',
    type: 'select',
    list: 'feeList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '退款状态',
    value: 'isDeduction',
    type: 'select',
    list: 'deductionList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  // {
  //   type: 'button',
  //   className: 'form-item--btns',
  // },
];
