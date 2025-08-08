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

export const SEARCH_FIELD_LIST_PAYMENT_CLAIM_BXFK = [
  {
    label: '报销单号',
    value: 'u_expense_sn',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '付款时间',
    value: 'payment_time',
    type: 'slot',
  },
  {
    label: '收款方户名',
    value: 'payee_name',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '付款状态',
    value: 'payment_status',
    type: 'select',
    list: 'payment_status_list',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '付款单号',
    value: 'sn',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '付款金额',
    value: 'payment_amount',
    type: 'slot',
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
];
