export const FIELD_LIST_ALLOC = [
  {
    label: '可平账金额',
    value: 'reTranAmount',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '本次平账金额',
    value: 'allocAmount',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '平账人',
    value: 'allocBy',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '付款方账号',
    value: 'oppAccountNo',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '付款方户名',
    value: 'oppAccountName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '摘要',
    value: 'digest',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    type: 'slot',
    value: 'line',
    className: 'one-line',
  },
  {
    label: '备注',
    value: 'remark',
    type: 'input',
    className: 'wid_100',
    el: {
      clearable: true,
      type: 'textarea',
      style: {
        width: '560px',
        maxWidth: 'calc(90vw - 200px)',
      },
    },
  },
];
