export const FIELD_LIST_PAYMENT_CLAIM = [
  {
    label: '可认领金额',
    value: 'reclaimAmount',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '本次认领金额',
    value: 'claimAmount',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '认领人',
    value: 'claimBy',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '手续费',
    value: 'handlingFee',
    type: 'input',
    event: 'handlingFee',
    el: {
      clearable: true,
      'v-inputLimit': { limit: 2 },
      disabled: true,
    },
  },
  {
    label: '对方账号',
    value: 'oppAccountNo',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '对方账户名称',
    value: 'oppAccountName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '附言',
    value: 'lvmsg',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  // {
  //   label: '摘要',
  //   value: 'digest',
  //   type: 'input',
  //   el: {
  //     disabled: true,
  //   },
  // },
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
