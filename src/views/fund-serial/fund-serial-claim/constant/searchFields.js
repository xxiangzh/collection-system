export function generateTimeEl(day = 31) {
  function disabledDate() {
    return false;
  }

  const el = {
    clearable: true,
    type: 'daterange',
    valueFormat: 'yyyy-MM-dd HH:mm:ss',
    'default-time': ['00:00:00', '23:59:59'],
    'picker-options': {
      onPick({ maxDate, minDate }) {
        el.setDisabledDate({ maxDate, minDate });
      },
      disabledDate,
    },
    setDisabledDate({ maxDate, minDate } = {}) {
      const ts = 60 * 60 * 24 * 1000 * day;
      el['picker-options'] = {
        ...el['picker-options'],
        disabledDate:
          (maxDate && !minDate) || (minDate && !maxDate)
            ? function (time) {
                const date = maxDate || minDate;
                return time.getTime() >= date.getTime() + ts || time.getTime() <= date.getTime() - ts;
              }
            : disabledDate,
      };
    },
  };

  return el;
}

export const FIELD_LIST = [
  {
    label: '交易时间',
    value: 'tranTime',
    type: 'slot',
    slotName: 'form-tranTime',
  },
  {
    label: '本方开户行账户',
    value: 'accountNoArr',
    type: 'select',
    list: 'accountNoList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      multiple: true,
      filterable: true,
      'collapse-tags': true,
      'popper-class': 'account-no-select-popper',
    },
  },
  {
    label: '对方账户名称',
    value: 'oppAccountName',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '交易金额',
    value: 'tranAmount',
    type: 'slot',
    slotName: 'form-tranAmount',
  },
  {
    label: '银行流水号',
    value: 'bankTranNo',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '摘要信息',
    value: 'smy',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '附言信息',
    value: 'lvmsg',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '认领方式',
    value: 'claimWay',
    type: 'select',
    list: 'claimWayList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      filterable: true,
    },
  },
  {
    label: '类型',
    value: 'serialType',
    type: 'select',
    list: 'serialTypeList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      filterable: true,
    },
  },
  {
    label: '交易类型',
    value: 'fundTranType',
    type: 'select',
    list: 'fundTranTypeList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      filterable: true,
    },
  },
  // {
  //   label: '已认领项目',
  //   value: 'claimProjectId',
  //   type: 'select',
  //   list: 'projectList',
  //   hidden: true,
  //   defaultProps: {
  //     label: 'label',
  //     value: 'value',
  //   },
  //   el: {
  //     filterable: true,
  //     clearable: true,
  //     placeholder: '请选择物业项目',
  //   },
  // },
];

export const SEARCH_FIELD_LIST_PAYMENT_CLAIM_PAY = [
  // {
  //   label: '物业项目',
  //   value: 'projectIdList',
  //   type: 'select',
  //   event: 'projectIdList',
  //   list: 'projectList',
  //   defaultProps: {
  //     label: 'label',
  //     value: 'value',
  //   },
  //   el: {
  //     filterable: true,
  //     clearable: true,
  //     multiple: true,
  //     'collapse-tags': true,
  //     placeholder: '请选择物业项目',
  //   },
  // },
  {
    label: '收款时间',
    value: 'payTime',
    type: 'slot',
  },
  {
    label: '付款方式',
    value: 'payWay',
    type: 'select',
    list: 'paywayList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '支付机构',
    value: 'payChannel',
    type: 'select',
    list: 'payChannelList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '楼栋单元',
    value: 'buildingIdList',
    type: 'select',
    list: 'buildingsList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      filterable: true,
      multiple: true,
      'collapse-tags': true,
      disabled: true,
    },
  },
  {
    label: '计费对象',
    value: 'chargeObjectName',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '客户名称',
    value: 'userName',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '收款金额',
    value: 'amount',
    type: 'slot',
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
];

export const SEARCH_FIELD_LIST_PAYMENT_CLAIM_REFUND = [
  {
    label: '退款时间',
    value: 'refundTime',
    type: 'slot',
  },
  {
    label: '退款方式',
    value: 'refundWay',
    type: 'select',
    list: 'refundWayList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '楼栋单元',
    value: 'buildingIdList',
    type: 'select',
    list: 'buildingsList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      filterable: true,
      multiple: true,
      'collapse-tags': true,
      disabled: true,
    },
  },
  {
    label: '计费对象',
    value: 'chargeObjectName',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '客户名称',
    value: 'userName',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '退款金额',
    value: 'amount',
    type: 'slot',
  },
  {
    label: '支付单号',
    value: 'serialNo',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
];

export const SEARCH_FIELD_LIST_DETAIL = [
  // {
  //   label: '物业项目',
  //   value: 'projectIdList',
  //   type: 'select',
  //   list: 'projectList',
  //   defaultProps: {
  //     label: 'label',
  //     value: 'value',
  //   },
  //   el: {
  //     filterable: true,
  //     clearable: true,
  //     multiple: true,
  //     'collapse-tags': true,
  //     placeholder: '请选择物业项目',
  //   },
  // },
  {
    label: '客户名称',
    value: 'userName',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  // {
  //   label: '车牌号',
  //   value: 'chargeObjectName',
  //   type: 'input',
  //   el: {
  //     clearable: true,
  //   },
  // },
  {
    label: '计费对象',
    value: 'chargeObjectName',
    type: 'input',
    el: {
      clearable: true,
      placeholder: '请输入楼栋/房号/公区/车牌号',
    },
  },
  {
    label: '交易类型',
    value: 'reconTranType',
    type: 'select',
    list: 'reconTranTypeList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      filterable: true,
    },
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
];
