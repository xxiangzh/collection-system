export const FIELD_LIST = [
  {
    label: '应收金额',
    value: 'receivableAmount',
    type: 'input',
    el: {
      disabled: true,
      style: 'width:100%',
    },
  },
  {
    label: '实收金额',
    value: 'payAmount',
    type: 'input',
    el: {
      disabled: true,
      style: 'width:100%',
    },
  },
  {
    label: '创建用户',
    value: 'createBy',
    type: 'input',
    el: {
      disabled: true,
      style: 'width:100%',
    },
  },
  {
    label: '创建时间',
    value: 'createTime',
    type: 'input',
    el: {
      disabled: true,
      style: 'width:100%',
    },
  },
  {
    label: '收据摘要',
    value: 'receiptRemark',
    type: 'input',
    className: 'form-col-span-3',
    el: {
      clearable: true,
      style: 'width:100%',
    },
  },
  {
    value: 'receiptRemarkLog',
    type: 'slot',
    className: 'log-btn-item',
  },
  {
    label: '收款备注',
    value: 'remark',
    type: 'input',
    className: 'form-col-span-3',
    el: {
      clearable: true,
      style: 'width:100%',
    },
  },
  {
    value: 'remarkLog',
    type: 'slot',
    className: 'log-btn-item',
  },
];
